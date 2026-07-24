# ATScope

AI-powered Resume Analyzer that evaluates resumes for ATS compatibility, compares them against a job description, and provides actionable improvements using Groq AI.

---

## Features

- Upload PDF resumes
- Extract resume text automatically
- ATS Compatibility Score
- Job Match Score
- Resume Summary
- Strengths & Weaknesses Analysis
- Missing Skills & Keywords Detection
- AI-powered Resume Improvement Suggestions
- Bullet Point Rewrites
- Download Analysis Report as PDF
- Responsive Modern UI

---

## Tech Stack

### Frontend

- React
- Vite
- Tailwind CSS v4
- Axios
- jsPDF
- Lucide React

### Backend

- Node.js
- Express.js
- Groq API
- pdf-parse
- Multer
- Zod

---

## Project Structure

```
ATScope/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── api/
│   │   └── utils/
│
├── server/
│   ├── controllers/
│   ├── routes/
│   ├── services/
│   ├── middleware/
│   ├── utils/
│   └── prompts/
│
└── README.md
```

---

## How It Works

1. Upload your resume (PDF).
2. Resume text is extracted using **pdf-parse**.
3. Extracted text is sent to the backend.
4. Groq AI analyzes the resume.
5. Optionally compares it with a Job Description.
6. Returns:

- ATS Score
- Job Match Score
- Resume Summary
- Missing Skills
- Missing Keywords
- Strengths
- Weaknesses
- Resume Improvements
- Bullet Point Suggestions

7. Download the complete analysis as a PDF report.

---

## Installation

### Clone

```bash
git clone https://github.com/abhi-navz/ATScope.git
cd ATScope
```

---

### Backend

```bash
cd server
npm install
```

Create a `.env`

```env
PORT=5000

GROQ_API_KEY=your_groq_api_key

CLIENT_URL=http://localhost:5173
```

Run

```bash
npm run dev
```

---

### Frontend

```bash
cd client
npm install
```

Create `.env`

```env
VITE_API_URL=http://localhost:5000/api
```

Run

```bash
npm run dev
```

---

## API

### Analyze Resume

```
POST /api/analyze
```

Request

```json
{
  "resumeText": "...",
  "jobDescription": "..."
}
```

Returns

```json
{
  "success": true,
  "data": {
    "atsScore": 82,
    "jobMatchScore": 75,
    "summary": "...",
    "strengths": [],
    "weaknesses": [],
    "missingKeywords": [],
    "missingSkills": [],
    "improvements": [],
    "bulletPointSuggestions": []
  }
}
```

---

## Future Improvements

- Resume history
- Authentication
- Multiple resume comparison
- AI interview question generation
- Resume templates
- Keyword highlighting inside resume
- Section-wise ATS scoring

---

## Screenshots

### Landing Page

![Alt text](image.png)

### Analyis Page
![Alt text](image-3.png)

### Resume Analysis

![Alt text](image-1.png)

### Generated Report

![Alt text](image-2.png)

---

## Live Demo

Frontend:


Backend:


---

## Author

**Abhinav Gupta**

GitHub:
https://github.com/abhi-navz