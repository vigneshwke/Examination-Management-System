# ExamPro – Smart Examination & Results Management System

**Task ID:** WD-COL-003  
**Company:** Data Alcott Systems  
**Domain:** Education & Assessment (Frontend-Only Web Application)

## Overview
ExamPro is a modern, responsive, SaaS-style Examination & Results Management System built with **HTML5, CSS3, Vanilla JavaScript, Chart.js, Font Awesome, and jsPDF**, powered by **Vite** and persisted via `localStorage`.

## Modules Implemented
1. **Authentication & Role Management (`login.html`, `register.html`, `js/auth.js`)** – Role-based access for Administrator, Faculty, and Student with demo quick-fill accounts, password visibility toggle, and profile settings.
2. **Main Dashboard (`pages/dashboard.html`, `js/dashboard.js`)** – Dynamic statistics cards, 4 interactive Chart.js analytics charts, upcoming schedule, recent results, top-performing students, and live activity feed.
3. **Examination Scheduling (`pages/examinations.html`, `js/examinations.js`)** – Full CRUD, search & multi-filter, exam templates, calendar timetable view, and hall/time conflict detection.
4. **Subject Management (`pages/subjects.html`, `js/subjects.js`)** – Full CRUD for engineering subjects, credits, internal/external marks, exam patterns, and syllabus viewer.
5. **Student Management (`pages/students.html`, `js/students.js`)** – Realistic South Indian student directory, CRUD, department/semester filters, and academic profile modal.
6. **Hall Ticket Generation (`pages/hall-tickets.html`, `js/hall-tickets.js`)** – Authentic admit card preview, bulk generation simulation, print layout, and jsPDF download.
7. **Simulated Online Examination (`pages/online-exam.html`, `js/online-exam.js`)** – 20 realistic MCQs across Programming, DBMS, OS, and Web Tech with countdown timer, 5-state question palette, auto-save, auto-submit, and automatic scoring.
8. **Answer Sheet Management (`pages/answer-sheets.html`, `js/answer-sheets.js`)** – Review submitted scripts, compare against model answers, award descriptive marks, and sync with results.
9. **Result Processing (`pages/results.html`, `js/results.js`)** – Configurable passing threshold, automatic grade calculation (`O` to `F`), result publishing, and merit list generation.
10. **Student Marksheet (`pages/marksheet.html`, `js/marksheet.js`)** – Official consolidated marksheet with PDF download and print support.
11. **Reports & Analytics (`pages/reports.html`, `js/reports.js`)** – Department, subject, merit, semester, and pass/fail reports with Chart.js visuals, CSV export, PDF export, and printing.

## Getting Started
```bash
npm install
npm run dev
```

### Production Build
```bash
npm run build
npm run preview
```

## Demo Credentials
- **Administrator:** `admin@exampro.edu` / `Password@123`
- **Faculty:** `faculty@exampro.edu` / `Password@123`
- **Student:** `student@exampro.edu` / `Password@123`
