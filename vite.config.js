import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        login: resolve(__dirname, 'login.html'),
        register: resolve(__dirname, 'register.html'),
        dashboard: resolve(__dirname, 'pages/dashboard.html'),
        examinations: resolve(__dirname, 'pages/examinations.html'),
        subjects: resolve(__dirname, 'pages/subjects.html'),
        students: resolve(__dirname, 'pages/students.html'),
        hallTickets: resolve(__dirname, 'pages/hall-tickets.html'),
        onlineExam: resolve(__dirname, 'pages/online-exam.html'),
        answerSheets: resolve(__dirname, 'pages/answer-sheets.html'),
        results: resolve(__dirname, 'pages/results.html'),
        marksheet: resolve(__dirname, 'pages/marksheet.html'),
        reports: resolve(__dirname, 'pages/reports.html'),
      },
    },
  },
});
