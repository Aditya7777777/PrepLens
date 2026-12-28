import dotenv from "dotenv";
dotenv.config();
import {GoogleGenAI} from "@google/genai"
import * as z from "zod"


// Creating instance of ai 
const ai = new GoogleGenAI({
    apiKey:process.env.GOOGLE_GENAI_API_KEY
})

async function invokeGeminiAi(){
    const response = await ai.models.generateContent({
        model:"gemini-3.5-flash-lite",
        contents:"Hello gemini ! Explain what is interview ?"
    })

    console.log(response.text)
}




const interviewReportJSONSchema = {
    type: "object",
    properties: {
        matchScore: {
            type: "number",
            description: "A score between 0 to 100 indicating how well the candidate's profile matches the job description."
        },

        technicalQuestions: {
            type: "array",
            description: "Technical questions that can be asked in the interview along with their intention and how to answer them.",
            items: {
                type: "object",
                properties: {
                    question: {
                        type: "string",
                        description: "The technical question that can be asked in the interview."
                    },
                    intention: {
                        type: "string",
                        description: "The intention of the interviewer behind asking this question."
                    },
                    answer: {
                        type: "string",
                        description: "How to answer this question, what points to cover, what approach to take, etc."
                    }
                },
                required: ["question", "intention", "answer"]
            }
        },

        behavioralQuestions: {
            type: "array",
            description: "Behavioral questions that can be asked in the interview along with their intention and how to answer them.",
            items: {
                type: "object",
                properties: {
                    question: {
                        type: "string",
                        description: "The behavioral question that can be asked in the interview."
                    },
                    intention: {
                        type: "string",
                        description: "The intention of the interviewer behind asking this question."
                    },
                    answer: {
                        type: "string",
                        description: "How to answer this question, what points to cover, what approach to take, etc."
                    }
                },
                required: ["question", "intention", "answer"]
            }
        },

        skillGaps: {
            type: "array",
            description: "List of skill gaps in the candidate's profile along with their severity.",
            items: {
                type: "object",
                properties: {
                    skill: {
                        type: "string",
                        description: "The skill which the candidate is lacking."
                    },
                    severity: {
                        type: "string",
                        enum: ["low", "medium", "high"],
                        description: "The severity of the skill gap, i.e. how important it is to address this gap for the target role."
                    }
                },
                required: ["skill", "severity"]
            }
        },

        preparationPlans: {
            type: "array",
            description: "A day-by-day preparation plan for the candidate to follow.",
            items: {
                type: "object",
                properties: {
                    day: {
                        type: "number",
                        description: "The day number in the preparation plan, starting from 1."
                    },
                    focus: {
                        type: "string",
                        description: "The main focus or topic to cover on this day."
                    },
                    tasks: {
                        type: "array",
                        items: {
                            type: "string"
                        },
                        description: "List of specific tasks to complete on this day."
                    }
                },
                required: ["day", "focus", "tasks"]
            }
        },
    },

    required: [
        "matchScore",
        "technicalQuestions",
        "behavioralQuestions",
        "skillGaps",
        "preparationPlans"
    ]
};

const interviewReportSchema = z.fromJSONSchema(interviewReportJSONSchema);



async function generateInterviewReport({resume,selfDescription,jobDescription}){

    const client = new GoogleGenAI({apiKey:process.env.GOOGLE_GENAI_API_KEY});

    const prompt = `Generate an interview report for a candidate with the following details
                    Resume: ${resume}
                    Self Description:${selfDescription}
                    Job Description:${jobDescription}`

    const response = await client.interactions.create({
        model: "gemini-3.5-flash-lite",
        input: prompt,
        response_format: {
            type: 'text',
            mime_type: 'application/json',
            schema: interviewReportJSONSchema
        },
        });
    

    const result = interviewReportSchema.parse(JSON.parse(response.output_text))
    return result
}

export default generateInterviewReport;