import express from "express";  // routing
import helmet from "helmet";    // some security
import errorHandler from "./middleware/errorHandler.js";
import studentRouter from "./route/studentRouter.js";
import cors from "cors";
import cookieParser from "cookie-parser";
import aiRouter from "./route/aiRouter.js";
import sanitizeOutput from "./utils/sanitizeOutput.js";

const app = express();
app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE","OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json()); //read json data from request body 

app.use(cookieParser());
app.use(helmet()); //add security header
app.use("/api/students",studentRouter);
app.use("/api/ai",aiRouter);

app.get("/api/student",(req,res)=>{
    res.json({
        "message":"student api"
    });
}) ;

app.get("/health", (req, res) => {
    res.status(200).json({
        success:true,
        message: "Backend is running"
    });
});

//simple api

/*app.get("/api/test",(req,res,next)=>{
    next(new Error("demo error"))
})*/
app.use(errorHandler);

export default app;