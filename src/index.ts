import express from "express"
import path from "path"
import cors from "cors"
import type { Request, Response } from "express";
import type { Quiz, QuizMetadata } from "./types";
import { readQuizzes } from "./server-extensions";
import { generateMetadata } from "./utils";


console.log("[INFO] initializing...")


const app = express();
let quizzes: Quiz[] = []
let quizzesMetadata: QuizMetadata[] = []
try 
{
    quizzes = readQuizzes()
    quizzesMetadata = generateMetadata(quizzes)
}
catch
{
    console.error("[ERROR] error while trying to read quizzes. does the `storage` dir exist?")
}


// allow traffic from any app/PWA
app.use(cors({
    origin: "*",
    methods: ["GET", "POST"],
    credentials: true
}));



app.get("/api/metadata", (req: Request, res: Response) => 
{
    res.json({ quizzes: quizzesMetadata })
})


app.get("/api/quiz/:hash", (req: Request, res: Response) => 
{
    const hash = req.params.hash

    const quiz = quizzes.find(x => x.hash === hash)

    if (quiz === undefined)
    {
        res.status(404).json({ error: "Quiz not found" });
        return
    }

    res.json(quiz ?? null)
})


app.listen(9173, "0.0.0.0", () => 
{
    console.log("[INFO] server started on port 9173...")
})