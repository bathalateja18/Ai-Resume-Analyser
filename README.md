# AI Resume Analyzer – Career Intelligence

An intelligent and responsive web application designed to help job seekers evaluate their resumes against specific job descriptions, identify skill gaps, and improve their resumes with AI-powered suggestions.

## 🚀 Project Overview

**AI Resume Analyzer** is a web-based application that aims to simplify the resume evaluation process.

Users can upload their resumes, provide a job description, and receive an analysis of how well their resume aligns with the targeted role.

The application provides an intuitive dashboard to visualize evaluation results, identify missing skills, review improvement suggestions, and track previous resume analyses.

This repository contains the frontend UI developed using React.js.

## ✨ Key Features

### 1. Dashboard
- Clean and modern dashboard interface.
- Resume upload section.
- Job description input section.
- Analysis initiation and loading states.
- Summary cards for displaying analysis insights.

### 2. Resume Upload
- Supports PDF and DOCX resume formats.
- File validation and upload feedback.
- User-friendly upload interface.

### 3. AI-Powered Resume Analysis
- Resume and job description comparison.
- Overall resume match score.
- Matching and missing skills identification.
- AI-generated resume improvement suggestions.
- Resume strengths and areas for improvement.

### 4. Analysis History
- View previously analyzed resumes.
- Display resume filenames, analysis dates, and match scores.
- Search evaluations by resume filename.
- Reopen detailed analysis reports.
- Delete individual history records.
- Store the latest five analysis records using browser localStorage.

### 5. User Interface
- Responsive design for desktop, tablet, and mobile devices.
- Light and dark theme support.
- Sidebar navigation for desktop.
- Bottom navigation for mobile devices.
- Reusable React components.
- CSS Modules for component-level styling.

### 6. About Page
- Application overview.
- Project features and capabilities.
- Information about the technologies used.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | Application logic |
| Ant Design | UI components |
| React Router DOM | Client-side navigation |
| React Icons | Icons |
| CSS3 | Styling and responsive layouts |
| CSS Modules | Component-level styling |
| Context API | Theme management |
| localStorage | Local analysis history |

## 📁 Project Structure

```text
Ai-Resume-Analyser/
│
├── public/
│
├── src/
│   ├── components/
│   │
│   ├── sideBar/
│   │
│   ├── MainUI/
│   │
│   ├── AnalyseHistory/
│   │
│   ├── About/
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

*The structure above is a high-level representation. Refer to the actual source folders for the complete component organization.*

## ⚙️ Installation and Setup

### Prerequisites

- Node.js
- npm
- Git

### Step 1: Clone the repository

```bash
git clone https://github.com/bathalateja18/Ai-Resume-Analyser.git
```

### Step 2: Navigate to the project directory

```bash
cd Ai-Resume-Analyser
```

### Step 3: Install dependencies

```bash
npm install
```

### Step 4: Start the development server

```bash
npm run dev
```

### Step 5: Open the application

Open the local development URL displayed in your terminal, usually:

```text
http://localhost:5173
```

## 📱 Responsive Design

The application is designed to provide a consistent experience across different screen sizes.

- **Desktop:** Sidebar navigation, dashboard cards, and structured analysis tables.
- **Tablet:** Adaptive layouts with optimized spacing and component sizing.
- **Mobile:** Bottom navigation, stacked cards, full-width input elements, and mobile-friendly history views.

## 🔮 Future Enhancements

The following features are planned for the next development phase:

- User registration and login.
- Spring Security-based authentication.
- MySQL database integration.
- Individual user profile management.
- Persistent user-specific analysis history.
- Backend-powered resume analysis.
- Secure storage and management of analysis reports.
- Search and filtering through historical evaluations.

## 🎯 Project Objective

The objective of this project is to build a practical AI-powered career assistance application that helps job seekers understand their resume's relevance to job opportunities and make data-driven improvements.

---

**Project Name:** AI Resume Analyzer – Career Intelligence  
**Category:** Full Stack Web Application  
**Frontend:** React.js  
**Status:** Frontend UI Development / Backend Integration Planned

Developed as a portfolio project to demonstrate frontend development, component-based architecture, responsive UI design, and full-stack application development skills.