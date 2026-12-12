import "dotenv/config"
import { GoogleGenAI } from "@google/genai";
const ai = new GoogleGenAI({
    apiKey:process.env.GEMINI_API_KEY
});
//Convert text into embeddings
export const createEmbedding= async (text,taskType)=>{
    const response=await ai.models.embedContent({
        model:"gemini-embedding-001",
        contents:text,
        config:{
            tastType:taskType
        }
    });
    return response.embeddings[0].values;
};
//generate answer using gemini
export const generateAnswer=async(question,context)=>{
    const response=await ai.models.generateContent({
        model:"gemini-3.5-flash-lite",
        contents:`
        Answer using only the following documnet information
        Document:
        ${context}
        Question:
        ${question}
        If the answer is available,
        say "Answer not found in the uploaded document."`
    });
    
    return response.text;
};