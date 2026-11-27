# ResumeRank AI 🚀

**An AI-powered resume analysis and building platform.**

ResumeRank AI helps users evaluate their resumes, improve resume content with AI, create professional resumes, and explore popular resume-building platforms.

## ✨ Features

### 1. Resume Analyzer
- Upload resumes in PDF and DOCX formats.
- Analyze resume content using AI.
- Get an overall resume score out of 100.
- Identify strengths, missing sections, and areas for improvement.
- Receive recommended skills and suggestions.

### 2. AI Resume Builder
- Create a professional resume using a clean, single-column template.
- Enter personal, educational, and professional details.
- Preview changes in real time.
- Improve resume content using the Gemini AI assistant.
- Download the completed resume as a PDF.

### 3. Resume Platform Rankings
- Explore popular online resume-building platforms.
- Search platforms by name.
- Filter platforms based on available features.
- Compare platform information and visit their official websites.

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Backend | Node.js, Express.js |
| AI Integration | Google Gemini API |
| Resume Processing | PDF-Parse, Mammoth |
| File Upload | Multer |
| Environment Configuration | dotenv |

## 📁 Project Structure

```text
ResumeRank-AI/
│
├── frontend/
│   ├── index.html
│   ├── builder.html
│   ├── platforms.html
│   │
│   ├── css/
│   │   ├── style.css
│   │   ├── builder.css
│   │   └── platforms.css
│   │
│   └── js/
│       ├── main.js
│       ├── builder.js
│       └── platforms.js
│
└── backend/
    ├── server.js
    ├── package.json
    ├── package-lock.json
    ├── .env
    └── .gitignore
```

## ⚙️ Installation & Setup

### Prerequisites
- Node.js and npm
- Git
- Google Gemini API key

### 1. Clone the repository

```bash
git clone https://github.com/tawfiq24-git/ResumeRank-AI.git
cd ResumeRank-AI
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `backend` folder:

```env
GEMINI_API_KEY=your_gemini_api_key
PORT=5000
```

Keep your API key private. Never commit your `.env` file.

### 4. Start the backend server

```bash
npm run dev
```

The backend will run at:

`http://localhost:5000`

### 5. Open the frontend

Open `frontend/index.html` using VS Code Live Server or another local static server.

## 🔌 Backend API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check backend status |
| POST | `/api/analyze` | Analyze an uploaded resume |
| POST | `/api/improve` | Improve resume content using AI |

## 🔐 Security

- API keys are stored in environment variables.
- `.env` and `node_modules` are excluded from Git using `.gitignore`.
- Resume uploads have a file-size limit.

## 🚧 Future Improvements

- MongoDB integration
- User authentication and profiles
- Resume history and saved documents
- Additional resume templates
- Improved AI reliability and error handling
- Cloud deployment and CI/CD integration

## 👨‍💻 Developer

**Mohammed Tawfiq H**

- GitHub: [@tawfiq24-git](https://github.com/tawfiq24-git)
- Project Repository: [ResumeRank AI](https://github.com/tawfiq24-git/ResumeRank-AI)

---

⭐ If you find this project interesting, consider giving the repository a star!

**ResumeRank AI — Analyze. Improve. Build.**
