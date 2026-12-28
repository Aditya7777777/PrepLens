import express from 'express'
import authUser from '../middlewares/auth.middleware.js'
import interviewController  from "../controllers/interview.controller.js"
import upload from "../middlewares/file.middleware.js"

const interviewRouter = express.Router()

/*
@route POST /api/interview 
@description generate new interview report on the basis of user self description,resume pdf and job Description
@access private
 */
console.log("authUser:", typeof authUser);
console.log("upload.single:", typeof upload.single);
console.log("upload.single('resume'):", typeof upload.single("resume"));
console.log("generateInterViewReportController:", typeof generateInterViewReportController);
interviewRouter.post("/",authUser,upload.single("resume"),interviewController.generateInterViewReportController)

/*
@route GET /api/interview/report/:interviewId 
@description get interview report by interviewId
@access private
 */

interviewRouter.get("/report/:interviewId",authUser,upload.single("resume"),interviewController.getInterviewReportByIdController)

/**
 * @route GET /api/interview/
 * @description get all interview reports of logged in user.
 * @access private
 */
interviewRouter.get("/", authUser, interviewController.getAllInterviewReportsController)






export default interviewRouter