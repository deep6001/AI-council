import express from "express";
import { runDebateStream } from "../debateModel/debateEngine.js";

const router = express.Router();

router.get("/debate-stream", async (req, res) => {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  const { topic, personalities } = req.query;

  console.log(topic,personalities)

  if (!topic || !personalities) {
    res.write(
      `data: ${JSON.stringify({
        type: "error",
        text: "Invalid topic or personalities",
      })}\n\n`
    );
    return res.end();
  }

  try {
    await runDebateStream(
      topic,
      JSON.parse(personalities),
      res
    );
  } catch (err) {
    console.error(err);
    console.log(err)
    res.write(
      `data: ${JSON.stringify({
        type: "error",
        text: "Debate failed",
      })}\n\n`
    );
    res.end();
  }
});

export default router;
