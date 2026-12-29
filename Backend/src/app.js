import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(cors({
<<<<<<< HEAD
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
=======
    origin: "https://prep-lens-57rk.onrender.com",
>>>>>>> abc8fc9d67222412b186bd3693f8b21ae83bc830
    credentials: true
}));

app.get("/health", (req, res) => {
    res.status(200).json({ status: "ok" });
});

// Import all the routes over here
import authRouter from "./routes/auth.routes.js";
import interviewRouter from "./routes/interview.routes.js";

// Using all the routes over here
app.use("/api/auth", authRouter);
app.use("/api/interview", interviewRouter);

export default app;
 
