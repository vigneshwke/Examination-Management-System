// =========================================================
// ExamPro – Reports & Analytics (CSV, PDF, Print, Charts)
// =========================================================

import Chart from 'chart.js/auto';
import { jsPDF } from 'jspdf';
import {
  requireAuth,
  renderAppShell,
  getData,
  STORAGE_KEYS,
  INSTITUTION,
  exportToCSV,
  showToast,
} from './app.js';

const session = requireAuth(['admin', 'faculty']);
let currentHeaders = [];
let currentRows = [];
let currentTitle = 'Report';

if (session) {
  renderAppShell('reports');
  initReportsPage();
}

function initReportsPage() {
  renderCharts();
  generateReport();

  document.getElementById('reportTypeSelect').addEventListener('change', generateReport);
  document.getElementById('applyReportBtn').addEventListener('click', generateReport);
  document.getElementById('exportCsvBtn').addEventListener('click', () => {
    exportToCSV(`ExamPro_${currentTitle.replace(/\s+/g, '_')}.csv`, currentHeaders, currentRows);
  });
  document.getElementById('printReportBtn').addEventListener('click', () => window.print());
  document.getElementById('exportPdfBtn').addEventListener('click', downloadReportPDF);
}

function renderCharts() {
  const results = getData(STORAGE_KEYS.RESULTS);
  const grades = ['O', 'A+', 'A', 'B', 'C', 'D', 'F'];
  const gradeCounts = grades.map((g) => results.filter((r) => r.grade === g).length);

  new Chart(document.getElementById('repGradeChart'), {
    type: 'bar',
    data: {
      labels: grades,
      datasets: [{ label: 'Students', data: gradeCounts, backgroundColor: '#DC2626', borderRadius: 6 }],
    },
    options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } } },
  });

  const depts = ['Computer Science', 'Information Technology', 'AI & Data Science'];
  const deptAvgs = depts.map((d) => {
    const arr = results.filter((r) => r.department === d);
    return arr.length ? Math.round((arr.reduce((a, b) => a + b.percentage, 0) / arr.length) * 10) / 10 : 0;
  });

  new Chart(document.getElementById('repDeptChart'), {
    type: 'doughnut',
    data: {
      labels: depts,
      datasets: [{ data: deptAvgs, backgroundColor: ['#1A1A2E', '#DC2626', '#16A34A'] }],
    },
    options: { responsive: true, maintainAspectRatio: false },
  });
}

function generateReport() {
  const type = document.getElementById('reportTypeSelect').value;
  const from = document.getElementById('repDateFrom').value;
  const to = document.getElementById('repDateTo').value;

  const results = getData(STORAGE_KEYS.RESULTS);
  const exams = getData(STORAGE_KEYS.EXAMS).filter((e) => {
    if (from && e.date < from) return false;
    if (to && e.date > to) return false;
    return true;
  });

  if (type === 'department') {
    currentTitle = 'Department-Wise Performance Report';
    currentHeaders = ['Department', 'Total Appeared', 'Passed', 'Failed', 'Pass %', 'Avg Score %'];
    const depts = ['Computer Science', 'Information Technology', 'AI & Data Science'];
    currentRows = depts.map((d) => {
      const list = results.filter((r) => r.department === d);
      const passed = list.filter((r) => r.status !== 'Failed').length;
      const failed = list.length - passed;
      const passPct = list.length ? ((passed / list.length) * 100).toFixed(1) : '0.0';
      const avg = list.length ? (list.reduce((a, b) => a + b.percentage, 0) / list.length).toFixed(1) : '0.0';
      return [d, list.length, passed, failed, `${passPct}%`, `${avg}%`];
    });
  } else if (type === 'subject') {
    currentTitle = 'Subject-Wise Performance Report';
    currentHeaders = ['Subject Code', 'Subject Name', 'Appeared', 'Passed', 'Avg Marks', 'Pass %'];
    const subjects = getData(STORAGE_KEYS.SUBJECTS);
    currentRows = subjects.map((s) => {
      const list = results.filter((r) => r.subjectCode === s.code);
      const passed = list.filter((r) => r.status !== 'Failed').length;
      const avg = list.length ? (list.reduce((a, b) => a + b.marksObtained, 0) / list.length).toFixed(1) : '0.0';
      const passPct = list.length ? ((passed / list.length) * 100).toFixed(1) : '0.0';
      return [s.code, s.name, list.length, passed, avg, `${passPct}%`];
    });
  } else if (type === 'merit') {
    currentTitle = 'Merit List Report';
    currentHeaders = ['Rank', 'Register No', 'Student Name', 'Department', 'Subject', 'Percentage', 'Grade'];
    currentRows = [...results]
      .filter((r) => r.status !== 'Failed')
      .sort((a, b) => b.percentage - a.percentage)
      .map((r, i) => [`#${i + 1}`, r.studentId, r.studentName, r.department, r.subjectCode, `${r.percentage}%`, r.grade]);
  } else if (type === 'passfail') {
    currentTitle = 'Pass & Fail Percentage Summary';
    currentHeaders = ['Metric', 'Count', 'Percentage'];
    const total = results.length || 1;
    const pass = results.filter((r) => r.status !== 'Failed').length;
    const fail = results.length - pass;
    currentRows = [
      ['Total Evaluated Records', results.length, '100%'],
      ['Passed / Merit / Distinction', pass, `${((pass / total) * 100).toFixed(1)}%`],
      ['Failed', fail, `${((fail / total) * 100).toFixed(1)}%`],
    ];
  } else if (type === 'semester') {
    currentTitle = 'Semester-Wise Performance Report';
    currentHeaders = ['Semester', 'Records', 'Passed', 'Average %'];
    const sems = [...new Set(results.map((r) => r.semester))].sort();
    currentRows = sems.map((sem) => {
      const list = results.filter((r) => r.semester === sem);
      const passed = list.filter((r) => r.status !== 'Failed').length;
      const avg = (list.reduce((a, b) => a + b.percentage, 0) / list.length).toFixed(1);
      return [`Semester ${sem}`, list.length, passed, `${avg}%`];
    });
  } else if (type === 'examination') {
    currentTitle = 'Examination Schedule Report';
    currentHeaders = ['Exam ID', 'Subject', 'Type', 'Date', 'Hall', 'Status'];
    currentRows = exams.map((e) => [e.id, `${e.subjectCode} - ${e.subjectName}`, e.examType, e.date, e.hall, e.status]);
  } else {
    currentTitle = 'Student Performance Report';
    currentHeaders = ['Register No', 'Student Name', 'Subject', 'Marks', 'Percentage', 'Grade', 'Status'];
    currentRows = results.map((r) => [r.studentId, r.studentName, r.subjectName, r.marksObtained, `${r.percentage}%`, r.grade, r.status]);
  }

  document.getElementById('reportTableTitle').textContent = currentTitle;
  document.getElementById('reportTableHead').innerHTML = `<tr>${currentHeaders.map((h) => `<th>${h}</th>`).join('')}</tr>`;
  document.getElementById('reportTableBody').innerHTML = currentRows.length
    ? currentRows.map((row) => `<tr>${row.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')
    : `<tr><td colspan="${currentHeaders.length}" class="empty-state">No records found for selected filters.</td></tr>`;
}

function downloadReportPDF() {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
  doc.setFillColor(26, 26, 46);
  doc.rect(0, 0, 297, 24, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(15);
  doc.text(`${INSTITUTION.name} – ${currentTitle}`, 14, 15);

  doc.setTextColor(15, 23, 42);
  doc.setFontSize(9.5);
  let y = 36;
  const colW = Math.floor(270 / Math.max(currentHeaders.length, 1));
  doc.setFont(undefined, 'bold');
  currentHeaders.forEach((h, i) => doc.text(String(h), 14 + i * colW, y));
  y += 7;
  doc.setFont(undefined, 'normal');
  currentRows.slice(0, 22).forEach((row) => {
    row.forEach((cell, i) => doc.text(String(cell).slice(0, 24), 14 + i * colW, y));
    y += 7;
  });

  doc.save(`ExamPro_${currentTitle.replace(/\s+/g, '_')}.pdf`);
  showToast('PDF report downloaded', 'success');
}
