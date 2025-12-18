import { initChatModel } from "langchain";

process.env.GOOGLE_API_KEY = "AIzaSyB21M6qBtYYIN1SGgfuK04Vjvk1J4dWbIk";

const model = await initChatModel("google-genai:gemini-2.5-flash-lite");

export default model;

// import { ChatOpenAI } from "@langchain/openai";
// import "dotenv/config";

// const model = new ChatOpenAI({
//   apiKey: process.env.XAI_API_KEY,
//   model: "grok-2-latest",
//   temperature: 0.7,
//   configuration: {
//     baseURL: "https://api.x.ai/v1",
//   },
// });

// export default model;
