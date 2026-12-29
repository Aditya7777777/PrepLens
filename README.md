# PrepLens – AI-Powered Interview Preparation Platform

**See Your Potential. Prepare with Intelligence.**

PrepLens is an AI-powered interview preparation platform that helps job seekers understand their strengths, identify skill gaps, and prepare effectively for their desired job roles.

By analyzing a candidate's resume, self-description, and target job description, PrepLens generates a personalized interview preparation report using Artificial Intelligence.

## Overview

Preparing for interviews can be challenging, especially when candidates are unsure whether their skills and experience align with a particular job role.

PrepLens simplifies this process by using AI to evaluate candidate profiles against job requirements and generate actionable insights to improve interview readiness.

## Features

- **AI-Powered Resume Analysis:** Analyzes uploaded resumes to understand a candidate's skills, experience, and qualifications.
- **Job Description Analysis:** Identifies the skills, technologies, and qualifications expected by the employer.
- **Personalized Profile Evaluation:** Evaluates the candidate's self-description alongside their resume and job requirements.
- **Match Score:** Generates an AI-based compatibility score between the candidate's profile and the target job.
- **Technical Interview Questions:** Generates role-specific technical questions based on the candidate's skills and job requirements.
- **Behavioral Interview Questions:** Provides behavioral questions to help candidates prepare for HR and managerial interviews.
- **Skill Gap Analysis:** Identifies missing or underdeveloped skills required for the target position.
- **Personalized Preparation Plan:** Suggests actionable steps to improve interview readiness.
- **User Authentication:** Provides secure registration and login functionality.
- **Interview Report Management:** Allows authenticated users to access their generated interview reports.

## Tech Stack

### Frontend
- React.js
- JavaScript
- SCSS
- Axios
- React Router

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- Cookie-based Authentication
- Multer
- PDF Parse

### Artificial Intelligence
- Google Gemini API
- Google GenAI SDK
- Zod (Structured Output Validation)

## Application Workflow

1. **Register / Login:** Create an account or log in to PrepLens.
2. **Upload Resume:** Upload your resume in PDF format.
3. **Provide Self Description:** Describe your background, experience, technical skills, and career goals.
4. **Enter Job Description:** Paste the job description of the position you want to apply for.
5. **AI Analysis:** PrepLens processes the provided information using Google Gemini.
6. **Generate Report:** Receive a personalized interview preparation report containing:
   - Match Score
   - Technical Questions
   - Behavioral Questions
   - Skill Gaps
   - Preparation Plan

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- MongoDB
- npm
- Google Gemini API Key

### 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd PrepLens
```

### 2. Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file in the Backend directory:

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GOOGLE_GENAI_API_KEY=your_gemini_api_key
```

Start the backend server:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd Frontend
npm install
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

### Deploying on Render

The root `render.yaml` defines the frontend static site and backend web service.
Create a new Render Blueprint from this repository, then provide the requested
`MONGODB_URI`, `JWT_SECRET`, and `GOOGLE_GENAI_API_KEY` values for the backend.
The frontend is configured to call the Render API service, and its rewrite rule
keeps client-side routes such as `/login` and `/app` working on refresh.

For separate manual deployments, use `Frontend/vite-project` as the static-site
root directory with `npm ci && npm run build` and `dist` as the publish directory.
Set `VITE_API_BASE_URL` to the backend URL. Deploy `Backend` as a Node web service
with `npm install` and `npm start`; set `FRONTEND_URL` to the frontend origin and
provide the same three backend secrets.

## AI Report Structure

PrepLens generates a structured interview preparation report containing:

| Section | Description |
|---|---|
| Match Score | Evaluates alignment between the candidate and job requirements. |
| Technical Questions | Generates technical interview questions. |
| Behavioral Questions | Generates behavioral and HR interview questions. |
| Skill Gaps | Identifies skills that need improvement. |
| Preparation Plan | Provides recommendations for interview preparation. |

## Security

- JWT-based authentication.
- Protected API routes.
- Password hashing.
- Cookie-based session handling.
- Resume upload validation.
- Environment variables for sensitive credentials.

## Future Enhancements

- AI-powered mock interview simulations.
- Real-time interview practice.
- Voice-based interview assessments.
- Resume improvement suggestions.
- ATS-friendly resume evaluation.
- Personalized learning resources.
- Interview performance tracking.

## Contributing

Contributions, suggestions, and feature requests are welcome.

1. Fork the repository.
2. Create a new feature branch.
3. Commit your changes.
4. Push your branch.
5. Open a Pull Request.

## Author

**Aditya Godse**

- GitHub: [Aditya7777777](https://github.com/Aditya7777777)
- LinkedIn: [Aditya Godse](https://linkedin.com/in/adityavijaygodse/)

---

**PrepLens – Your AI-powered companion for smarter interview preparation.**
