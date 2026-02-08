import { BlmxExtractor } from "blmx-parser";
import type { Quiz } from "./types"
import { readFileSync, readdirSync } from "fs"
import { join } from "path";
import objectHash from "object-hash"

export function readQuizzes(): Quiz[]
{
   const quizzes: Quiz[] = []
   const files = readdirSync(join(__dirname, "../storage"));

   files.forEach(x =>
   {
      if (x.endsWith(".blmx"))
      {
            const resault = extractQuiz(x)
            
            if (!resault)
            {
               console.log("error parsing file: " + x)
               return
            }

            console.log(`[INFO] found quiz: ${x}`)

            quizzes.push(resault)
      }
   });

   return quizzes
}


function extractQuiz(filename: string): Quiz|null
{
   const rawContent = readFileSync(join(__dirname, "../storage/", filename), 'utf-8')
   try
   {
      const blmx_extractor = new BlmxExtractor(rawContent)
      const quiz = blmx_extractor.extractQuiz()

      const hash = objectHash(quiz)

      return { ...quiz, hash }
   }
   catch (e)
   {
      console.log(e)
      return null
   }
}