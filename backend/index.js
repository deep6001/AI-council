import express from 'express';
import { config } from 'dotenv';
import model from './debateModel/model.js'
import { runDebateStream } from "./debateModel/debateEngine.js";
import cors from 'cors';
import connectDb from './config/db.js';
import authRouter from './routes/auth.route.js';
import cookieParser from 'cookie-parser';
import RoomRouter from './routes/room.route.js';
import dotenv from 'dotenv';
import session from "express-session";
import PersonalityRouter from './routes/personality.route.js';
import debateRoutes from './routes/debate.route.js';


dotenv.config();
import './config/passport.js'


const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(
  session({
    secret: process.env.SESSION_SECRET || "secretkey",
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: false, // change to true in production (HTTPS)
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    },
  })
);

app.use(cookieParser());


connectDb();
app.use(express.json());

app.use('/auth',authRouter);
app.use('/rooms',RoomRouter); // Assuming you have room routes similar to auth routes
app.use('/personalities',PersonalityRouter);

app.get('/', (req, res) => {
  res.send('Hello, Debate Agent!');
});

app.use("/api", debateRoutes);


// const response = await model.invoke("Why do parrots talk?");

// console.log("Model response:", response.content);



// const result = await runDebate(`what is your Opinion on Kashmir Dispute in context of India-Pakistan Relations?who is right and who is wrong?`);
// console.log(JSON.stringify(result, null, 2));


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

