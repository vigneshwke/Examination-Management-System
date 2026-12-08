// =========================================================
// ExamPro – Hall Ticket Generation & PDF Export
// =========================================================

import { jsPDF } from 'jspdf';
import {
  requireAuth,
  renderAppShell,
  getData,
  STORAGE_KEYS,
  INSTITUTION,
  showToast,
  logActivity,
} from './app.js';

const session = requireAuth(['admin', 'faculty', 'student']);
let currentHallTicket = null;

if (session) {
  renderAppShell('hall-tickets');
  initHallTicketsPage();
}

function initHallTicketsPage() {
  const exams = getData(STORAGE_KEYS.EXAMS);
  const students = getData(STORAGE_KEYS.STUDENTS);

  const examSel = document.getElementById('htExamSelect');
  examSel.innerHTML = exams
    .map((e) => `<option value="${e.id}">${e.subjectCode} - ${e.subjectName} (${e.date})</option>`)
    .join('');

  const dataList = document.getElementById('htStudentList');
  dataList.innerHTML = students.map((s) => `<option value="${s.id} - ${s.name}"></option>`).join('');

  const searchInput = document.getElementById('htStudentSearch');
  if (session.role === 'student') {
    const stu = students.find((s) => s.id === (session.regNo || '23CS101')) || students[0];
    if (stu) {
      searchInput.value = `${stu.id} - ${stu.name}`;
      searchInput.readOnly = true;
    }
    document.getElementById('bulkGenerateBtn').style.display = 'none';
  } else if (students[0]) {
    searchInput.value = `${students[0].id} - ${students[0].name}`;
  }

  document.getElementById('generateHtBtn').addEventListener('click', generateSelectedHallTicket);
  document.getElementById('printHallTicketBtn').addEventListener('click', () => window.print());
  document.getElementById('downloadHallTicketPdfBtn').addEventListener('click', downloadHallTicketPDF);
  document.getElementById('bulkGenerateBtn').addEventListener('click', generateBulkHallTickets);

  generateSelectedHallTicket();
}

function findStudentFromInput(val) {
  const q = val.trim().toLowerCase();
  const students = getData(STORAGE_KEYS.STUDENTS);
  return (
    students.find((s) => `${s.id} - ${s.name}`.toLowerCase() === q) ||
    students.find((s) => s.id.toLowerCase().includes(q) || s.name.toLowerCase().includes(q))
  );
}

function generateSelectedHallTicket() {
  const examId = document.getElementById('htExamSelect').value;
  const studentVal = document.getElementById('htStudentSearch').value;
  const exams = getData(STORAGE_KEYS.EXAMS);
  const exam = exams.find((e) => e.id === examId) || exams[0];
  const student = findStudentFromInput(studentVal);

  if (!exam || !student) {
    showToast('Please select a valid examination and student.', 'warning');
    return;
  }

  const relatedExams = exams.filter(
    (e) => e.department === student.department || e.id === exam.id
  );
  const htNumber = `HT-${exam.id.slice(-3)}-${student.id}`;
  currentHallTicket = { htNumber, student, exam, schedule: relatedExams };

  renderHallTicketDocument(currentHallTicket);
}

function renderHallTicketDocument({ htNumber, student, exam, schedule }) {
  document.getElementById('hallTicketPreviewArea').innerHTML = `
    <div class="official-document" id="hallTicketDoc">
      <div class="doc-header">
        <div class="doc-header-left">
          <img src="../assets/images/logo.svg" alt="Institution Logo" />
          <div>
            <h2 style="font-size:19px; color:#1A1A2E;">${INSTITUTION.name}</h2>
            <div style="font-size:12px; color:#475569;">${INSTITUTION.address}</div>
            <div style="font-size:12.5px; font-weight:700; color:#DC2626; margin-top:2px;">${exam.name}</div>
          </div>
        </div>
        <div class="doc-title-badge">ADMIT CARD / HALL TICKET</div>
      </div>

      <div class="doc-student-grid">
        <table class="doc-meta-table">
          <tr><td class="label">Hall Ticket No</td><td><strong>${htNumber}</strong></td></tr>
          <tr><td class="label">Student Name</td><td><strong>${student.name}</strong></td></tr>
          <tr><td class="label">Register Number</td><td><strong>${student.id}</strong></td></tr>
          <tr><td class="label">Department</td><td>${student.department}</td></tr>
          <tr><td class="label">Semester / Section</td><td>Semester ${student.semester} (Section ${student.section})</td></tr>
          <tr><td class="label">Academic Year</td><td>${student.academicYear}</td></tr>
        </table>
        <div class="doc-photo-box">
          <img src="${student.photo}" alt="${student.name}" />
        </div>
      </div>

      <h4 style="margin-bottom:6px; color:#1A1A2E;">Examination Timetable</h4>
      <table class="doc-table">
        <thead>
          <tr>
            <th>Subject Code</th>
            <th>Subject Name</th>
            <th>Exam Date</th>
            <th>Timings</th>
            <th>Examination Hall</th>
          </tr>
        </thead>
        <tbody>
          ${schedule
            .map(
              (s) => `
            <tr>
              <td><strong>${s.subjectCode}</strong></td>
              <td>${s.subjectName}</td>
              <td>${s.date}</td>
              <td>${s.startTime} – ${s.endTime}</td>
              <td>${s.hall}</td>
            </tr>
          `
            )
            .join('')}
        </tbody>
      </table>

      <div class="doc-instructions">
        <strong>Important Instructions to Candidates:</strong>
        <ul style="margin:6px 0 0 18px; line-height:1.5;">
          <li>Candidates must carry this Hall Ticket and valid College ID card to the examination hall.</li>
          <li>Report to the allotted examination hall at least 15 minutes before the scheduled start time.</li>
          <li>Electronic gadgets, smartwatches, and programmable calculators are strictly prohibited.</li>
        </ul>
      </div>

      <div class="doc-signatures">
        <div class="doc-sig-line">Signature of Candidate</div>
        <div class="doc-sig-line">Controller of Examinations</div>
      </div>
    </div>
  `;
}

function downloadHallTicketPDF() {
  if (!currentHallTicket) return;
  const { htNumber, student, exam, schedule } = currentHallTicket;
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  doc.setFillColor(26, 26, 46);
  doc.rect(0, 0, 210, 28, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(16);
  doc.text(INSTITUTION.name, 14, 13);
  doc.setFontSize(10);
  doc.text(`EXAMINATION HALL TICKET • ${exam.name}`, 14, 21);

  doc.setTextColor(15, 23, 42);
  doc.setFontSize(11);
  let y = 40;
  const meta = [
    ['Hall Ticket No:', htNumber],
    ['Student Name:', student.name],
    ['Register Number:', student.id],
    ['Department:', student.department],
    ['Semester / Sec:', `Semester ${student.semester} / Section ${student.section}`],
    ['Primary Exam:', `${exam.subjectCode} - ${exam.subjectName}`],
  ];
  meta.forEach(([k, v]) => {
    doc.setFont(undefined, 'bold');
    doc.text(k, 14, y);
    doc.setFont(undefined, 'normal');
    doc.text(String(v), 58, y);
    y += 7;
  });

  y += 6;
  doc.setFillColor(220, 38, 38);
  doc.rect(14, y, 182, 8, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(9.5);
  doc.text('Code', 16, y + 5.5);
  doc.text('Subject', 38, y + 5.5);
  doc.text('Date', 105, y + 5.5);
  doc.text('Time', 132, y + 5.5);
  doc.text('Hall', 162, y + 5.5);

  y += 13;
  doc.setTextColor(15, 23, 42);
  schedule.forEach((s) => {
    doc.text(s.subjectCode, 16, y);
    doc.text(s.subjectName.slice(0, 32), 38, y);
    doc.text(s.date, 105, y);
    doc.text(`${s.startTime}-${s.endTime}`, 132, y);
    doc.text(s.hall.slice(0, 20), 162, y);
    y += 7;
  });

  y += 14;
  doc.setFontSize(9);
  doc.text('Instructions: Carry College ID card. Report 15 mins before exam. No electronic gadgets allowed.', 14, y);

  doc.save(`HallTicket_${student.id}.pdf`);
  showToast(`Downloaded HallTicket_${student.id}.pdf`, 'success');
}

function generateBulkHallTickets() {
  const examId = document.getElementById('htExamSelect').value;
  const exam = getData(STORAGE_KEYS.EXAMS).find((e) => e.id === examId);
  const students = getData(STORAGE_KEYS.STUDENTS);
  if (!exam) return;

  const card = document.getElementById('bulkHallTicketCard');
  const tbody = document.getElementById('bulkHallTicketBody');
  card.style.display = 'block';

  tbody.innerHTML = students
    .map((s) => {
      const htNo = `HT-${exam.id.slice(-3)}-${s.id}`;
      return `
      <tr>
        <td><strong>${htNo}</strong></td>
        <td>${s.id}</td>
        <td>${s.name}</td>
        <td>${s.department}</td>
        <td>${exam.subjectCode} - ${exam.subjectName}</td>
        <td><button class="btn btn-sm btn-secondary" data-preview-ht="${s.id}">Preview</button></td>
      </tr>
    `;
    })
    .join('');

  tbody.querySelectorAll('[data-preview-ht]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const stu = students.find((s) => s.id === btn.getAttribute('data-preview-ht'));
      if (stu) {
        document.getElementById('htStudentSearch').value = `${stu.id} - ${stu.name}`;
        generateSelectedHallTicket();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  });

  logActivity(`Bulk generated ${students.length} hall tickets for ${exam.subjectCode}`, 'info');
  showToast(`Generated ${students.length} hall tickets for ${exam.subjectCode}`, 'success');
}
