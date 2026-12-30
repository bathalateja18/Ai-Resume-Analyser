# AI Resume Analyzer – Career Intelligence

An AI-powered resume analysis application designed to help job seekers evaluate their resumes against job descriptions, identify skill gaps, and receive actionable suggestions to improve their resumes.

The project currently focuses on building a modern, responsive frontend interface using React.js. Backend integration and database connectivity are planned for the next development phase.

## 🚀 Project Overview

AI Resume Analyzer helps users understand how well their resumes align with a particular job role.

Users can upload a resume, provide a job description, and view an analysis dashboard containing:

- Overall resume match score.
- Matching technical skills.
- Missing skills.
- Resume strengths.
- AI-powered improvement suggestions.

The goal is to provide an intuitive platform that makes resume evaluation easier and helps candidates improve their job application readiness.

## ✨ Features

### 1. Dashboard
- Modern and user-friendly dashboard.
- Resume upload interface.
- Job description input.
- Analysis initiation interface.
- Responsive dashboard layout.

### 2. Resume Upload
- PDF and DOCX file format support.
- File validation and upload feedback.
- Simple drag-and-drop upload experience.

### 3. Resume Analysis Dashboard
- Circular progress indicator for resume match percentage.
- Dynamic score visualization from 0–100.
- Matching skills identification.
- Missing skills identification.
- Resume strengths overview.
- AI improvement suggestions with impact levels.

### 4. Analysis History
- View previous resume analysis records.
- Display resume filenames and match scores.
- Search analysis records.
- Access previous reports.
- Delete individual history records.
- Store the latest five analysis records using browser localStorage.

### 5. Responsive User Interface
- Desktop, tablet and mobile support.
- Sidebar navigation on desktop.
- Bottom navigation on mobile.
- Responsive dashboard cards.
- Mobile-friendly resume upload and analysis sections.

### 6. Theme Support
- Light theme.
- Dark theme.
- Theme management using React Context API.

### 7. Backend Development Announcement
- Scrolling announcement indicating that backend integration is under development.
- Informs users that some analysis features currently use sample data.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript (ES6+) | Application logic |
| Ant Design | UI components |
| React Router DOM | Navigation and routing |
| React Icons | Icon integration |
| React Circular Progressbar | Match score visualization |
| CSS3 | Styling and responsive design |
| CSS Modules | Component-level styling |
| Context API | Theme management |
| localStorage | Local analysis history |

## 📂 Project Structure

```text
Ai-Resume-Analyser/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── DevelopmentMarquee.jsx
│   │   └── DevelopmentMarquee.module.css
│   │
│   ├── MainUI/
│   │
│   ├── AnalyseHistory/
│   │
│   ├── ResumeAnalyse/
│   │   ├── ResumeAnalyse.jsx
│   │   └── ResumeAnalyse.module.css
│   │
│   ├── About/
│   │
│   ├── sideBar/
│   │
│   ├── context/
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
└── README.md
```

*This is a simplified representation of the project structure.*

## ⚙️ Installation and Setup

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/bathalateja18/Ai-Resume-Analyser.git
```

### 2. Navigate to the project directory

```bash
cd Ai-Resume-Analyser
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open the application

Visit the local development URL displayed in your terminal.

Usually:

```text
ai-resume-analyser-phi.vercel.appsh 
```

## 📱 Responsive Design

The application is designed to adapt to different screen sizes.

| Device | UI Experience |
|---|---|
| Desktop | Sidebar navigation and multi-column dashboard |
| Tablet | Adaptive card layouts and optimized spacing |
| Mobile | Bottom navigation and vertically stacked sections |

## 🔮 Future Enhancements – Phase 2

The next development phase will focus on backend integration and persistent user data.

### Backend Development
- Spring Boot REST API integration.
- Resume text extraction using Apache Tika.
- PDF and DOCX processing.
- Gemini API integration for AI-powered resume analysis.
- Dynamic analysis results from backend APIs.

### Database Integration
- MySQL database connectivity.
- Spring Data JPA and Hibernate.
- Persistent resume analysis history.
- User-specific analysis records.

### Authentication and User Management
- User registration.
- User login and logout.
- Spring Security authentication.
- Individual user profiles.
- Secure user data management.

### Additional Improvements
- Persistent analysis reports.
- Search and filtering of analysis history.
- Downloadable PDF analysis reports.
- Improved error handling and API response management.

## 🎯 Project Objective

The objective of this project is to develop a practical AI-powered career assistance application that helps job seekers evaluate their resumes against job descriptions and identify opportunities for improvement.

The project also demonstrates frontend development, reusable component architecture, responsive UI design, state management, and planned full-stack integration.

## 📌 Project Status

<escape>Frontend UI:</escape> Development in progress / UI implemented.

<escape>Backend:</escape> Under development.

<escape>Database:</escape> Planned for Phase 2.

<escape>Authentication:</escape> Planned for Phase 2.

## 👨‍💻 Author

**Teja Bathala**

GitHub: [bathalateja18](https://github.com/bathalateja18)

Project Repository: [AI Resume Analyzer](https://github.com/bathalateja18/Ai-Resume-Analyser)

---

*AI Resume Analyzer – Career Intelligence*

**Building smarter resumes for better career opportunities.**
