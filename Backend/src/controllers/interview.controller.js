
import { PDFParse } from "pdf-parse";
import generateInterviewReport from "../services/ai.service.js";
import interviewReportModel from "../models/interviewReport.model.js";

/*
@description Controller to generate interview report based on user self description ,resume and job description 
 */
async function generateInterViewReportController(req, res) {
    try {
        const resumeFile = req.file;

        if (!resumeFile) {
            return res.status(400).json({
                message: "Resume PDF is required."
            });
        }

        const { selfDescription, jobDescription } = req.body;

        if (!selfDescription || !jobDescription) {
            return res.status(400).json({
                message: "Self description and job description are required."
            });
        }

        // Extract text from PDF
        const parser = new PDFParse({
            data: new Uint8Array(resumeFile.buffer)
        });

        const resumeContent = await parser.getText();

        await parser.destroy();

        // Generate interview report using AI
        const interViewReportByAi = await generateInterviewReport({
            resume: resumeContent.text,
            selfDescription,
            jobDescription
        });

        
        // Save interview report in database
        const interviewReport = await interviewReportModel.create({
            user: req.user.id,
            resume: resumeContent.text,
            selfDescription,
            jobDescription,
            matchScore:interViewReportByAi.matchScore,
            technicalQuestions:interViewReportByAi.technicalQuestions,
            behavioralQuestions:interViewReportByAi.behavioralQuestions,
            skillGaps:interViewReportByAi.skillGaps,
            preparationPlans:interViewReportByAi.preparationPlans
        });

        return res.status(201).json({
            message: "Interview report generated successfully",
            interviewReport
        });

    } catch (err) {
        console.error("Interview Report Error:", err);

        return res.status(500).json({
            message: "Failed to generate interview report.",
            error: err.message
        });
    }
}

/*
@description Controller to get interview report by interviewId. 
 */
async function getInterviewReportByIdController(req,res) {
    const {interviewId} = req.params

    const interviewReport = await interviewReportModel.findOne({_id: interviewId,user: req.user.id})

    if(!interviewReport){
        return res.status(404).json({
            message:"Interview Report not found."
        })
    }

    res.status(200).json({
        message:"Interview Report fetched successfully",
        interviewReport
    })
    
}

/*
@description Controller to get interview report by interviewId. 
 */
async function getAllInterviewReportsController(req,res) {
    const interviewReports = await interviewReportModel.find({ user: req.user.id }).sort({ createdAt: -1 }).select("-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan")

    res.status(200).json({
        message: "Interview reports fetched successfully.",
        interviewReports
    })
    
}



export default {generateInterViewReportController,getInterviewReportByIdController,getAllInterviewReportsController};
