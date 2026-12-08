// =========================================================
// ExamPro – Student Marksheet & PDF Generation
// =========================================================

import { jsPDF } from 'jspdf';
import {
  requireAuth,
  renderAppShell,
  getData,
  STORAGE_KEYS,
  INSTITUTION,
  statusBadgeClass,
  showToast,
} from './app.js';

const session = requireAuth(['admin', 'faculty', 'student']);
let currentMarksheetData = null;

if (session) {
  renderAppShell('marksheet');
  initMarksheetPage();
}

function initMarksheetPage() {
  const students = getData(STORAGE_KEYS.STUDENTS);
  const exams = getData(STORAGE_KEYS.EXAMS);

  document.getElementById('msStudentList').innerHTML = students
    .map((s) => `<option value="${s.id}">${s.id} - ${s.name}</option>`)
    .join('');

  document.getElementById('msExamSelect').innerHTML += exams
    .map((e) => `<option value="${e.id}">${e.name} (${e.subjectCode})</option>`)
    .join('');

  const regInput = document.getElementById('msRegSearch');
  if (session.role === 'student') {
    regInput.value = session.regNo || '23CS101';
    regInput.readOnly = true;
  } else {
    regInput.value = '23CS101';
  }

  document.getElementById('viewMarksheetBtn').addEventListener('click', renderMarksheet);
  document.getElementById('printMarksheetBtn').addEventListener('click', () => window.print());
  document.getElementById('downloadMarksheetPdfBtn').addEventListener('click', downloadMarksheetPDF);

  renderMarksheet();
}

function renderMarksheet() {
  const regNo = (document.getElementById('msRegSearch').value || '').trim().toUpperCase();
  const examId = document.getElementById('msExamSelect').value;

  const student = getData(STORAGE_KEYS.STUDENTS).find((s) => s.id.toUpperCase() === regNo);
  if (!student) {
    document.getElementById('marksheetPreviewArea').innerHTML =
      '<div class="card empty-state"><i class="fa-solid fa-user-xmark"></i><div>No student found with Register Number: ' + regNo + '</div></div>';
    currentMarksheetData = null;
    return;
  }

  let results = getData(STORAGE_KEYS.RESULTS).filter((r) => r.studentId === student.id && r.published);
  if (examId) results = results.filter((r) => r.examId === examId);

  if (!results.length) {
    document.getElementById('marksheetPreviewArea').innerHTML =
      '<div class="card empty-state"><i class="fa-solid fa-file-circle-xmark"></i><div>No published results found for ' + student.name + '.</div></div>';
    currentMarksheetData = null;
    return;
  }

  const totalMax = results.reduce((acc, r) => acc + r.totalMarks, 0);
  const totalObt = results.reduce((acc, r) => acc + r.marksObtained, 0);
  const overallPct = totalMax > 0 ? Math.round((totalObt / totalMax) * 1000) / 10 : 0;
  const anyFail = results.some((r) => r.status === 'Failed');
  const finalResult = anyFail ? 'FAIL' : overallPct >= 75 ? 'PASS WITH DISTINCTION' : 'PASS';
  const examTitle = examId
    ? getData(STORAGE_KEYS.EXAMS).find((e) => e.id === examId)?.name || 'Academic Examination'
    : 'Consolidated Statement of Marks';

  currentMarksheetData = { student, results, totalMax, totalObt, overallPct, finalResult, examTitle };

  document.getElementById('marksheetPreviewArea').innerHTML = `
    <div class="official-document">
      <div class="doc-header">
        <div class="doc-header-left">
          <img src="../assets/images/logo.svg" alt="Institution Logo" />
          <div>
            <h2 style="font-size:19px; color:#1A1A2E;">${INSTITUTION.name}</h2>
            <div style="font-size:12px; color:#475569;">${INSTITUTION.address}</div>
            <div style="font-size:12.5px; font-weight:700; color:#DC2626; margin-top:2px;">${examTitle}</div>
          </div>
        </div>
        <div class="doc-title-badge">STATEMENT OF MARKS</div>
      </div>

      <table class="doc-meta-table" style="margin-bottom:18px;">
        <tr>
          <td class="label">Student Name</td><td><strong>${student.name}</strong></td>
          <td class="label">Register Number</td><td><strong>${student.id}</strong></td>
        </tr>
        <tr>
          <td class="label">Department</td><td>${student.department}</td>
          <td class="label">Semester</td><td>Semester ${student.semester} (Sec ${student.section})</td>
        </tr>
      </table>

      <table class="doc-table">
        <thead>
          <tr>
            <th>Subject Code</th>
            <th>Subject Name</th>
            <th>Internal</th>
            <th>External</th>
            <th>Total Marks</th>
            <th>Grade</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          ${results
            .map(
              (r) => `
            <tr>
              <td><strong>${r.subjectCode}</strong></td>
              <td>${r.subjectName}</td>
              <td>${r.internalMarks}</td>
              <td>${r.externalMarks}</td>
              <td><strong>${r.marksObtained}</strong> / ${r.totalMarks}</td>
              <td><strong>${r.grade}</strong></td>
              <td><span class="badge ${statusBadgeClass(r.status)}">${r.status}</span></td>
            </tr>
          `
            )
            .join('')}
        </tbody>
      </table>

      <div style="display:flex; justify-content:space-between; align-items:center; margin-top:20px; padding:14px 16px; background:#F8FAFC; border:1px solid #CBD5E1; border-radius:6px; flex-wrap:wrap; gap:12px;">
        <div><strong>Aggregate Marks:</strong> ${totalObt} / ${totalMax}</div>
        <div><strong>Overall Percentage:</strong> ${overallPct}%</div>
        <div><strong>Final Result:</strong> <span class="badge ${anyFail ? 'badge-danger' : 'badge-success'}">${finalResult}</span></div>
      </div>

      <div class="doc-signatures">
        <div class="doc-sig-line">Verified By (Faculty Advisor)</div>
        <div class="doc-sig-line">Controller of Examinations</div>
      </div>
    </div>
  `;
}

function downloadMarksheetPDF() {
  if (!currentMarksheetData) {
    showToast('No marksheet loaded to download', 'warning');
    return;
  }
  const { student, results, totalMax, totalObt, overallPct, finalResult, examTitle } = currentMarksheetData;
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  doc.setFillColor(26, 26, 46);
  doc.rect(0, 0, 210, 28, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(16);
  doc.text(INSTITUTION.name, 14, 13);
  doc.setFontSize(10);
  doc.text(`STATEMENT OF MARKS • ${examTitle}`, 14, 21);

  doc.setTextColor(15, 23, 42);
  doc.setFontSize(11);
  doc.text(`Student Name: ${student.name}`, 14, 40);
  doc.text(`Register No: ${student.id}`, 130, 40);
  doc.text(`Department: ${student.department}`, 14, 47);
  doc.text(`Semester: ${student.semester}`, 130, 47);

  let y = 58;
  doc.setFillColor(220, 38, 38);
  doc.rect(14, y, 182, 8, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(9.5);
  doc.text('Code', 16, y + 5.5);
  doc.text('Subject Name', 36, y + 5.5);
  doc.text('Int', 112, y + 5.5);
  doc.text('Ext', 128, y + 5.5);
  doc.text('Total', 144, y + 5.5);
  doc.text('Grade', 164, y + 5.5);
  doc.text('Status', 180, y + 5.5);

  y += 13;
  doc.setTextColor(15, 23, 42);
  results.forEach((r) => {
    doc.text(r.subjectCode, 16, y);
    doc.text(r.subjectName.slice(0, 34), 36, y);
    doc.text(String(r.internalMarks), 112, y);
    doc.text(String(r.externalMarks), 128, y);
    doc.text(`${r.marksObtained}/${r.totalMarks}`, 144, y);
    doc.text(r.grade, 164, y);
    doc.text(r.status, 180, y);
    y += 7;
  });

  y += 10;
  doc.setFont(undefined, 'bold');
  doc.text(`Aggregate: ${totalObt} / ${totalMax}   |   Overall Percentage: ${overallPct}%   |   Final Result: ${finalResult}`, 14, y);

  doc.save(`Marksheet_${student.id}.pdf`);
  showToast(`Downloaded Marksheet_${student.id}.pdf`, 'success');
}
