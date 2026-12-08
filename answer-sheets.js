// =========================================================
// ExamPro – Answer Sheet Management & Evaluation
// =========================================================

import {
  requireAuth,
  renderAppShell,
  getData,
  setData,
  STORAGE_KEYS,
  statusBadgeClass,
  calculateGradeAndStatus,
  showToast,
  logActivity,
} from './app.js';

const session = requireAuth(['admin', 'faculty']);
let activeSheetId = null;

if (session) {
  renderAppShell('answer-sheets');
  initAnswerSheets();
}

function initAnswerSheets() {
  const subjects = getData(STORAGE_KEYS.SUBJECTS);
  const exams = getData(STORAGE_KEYS.EXAMS);

  document.getElementById('asFilterSubject').innerHTML += subjects
    .map((s) => `<option value="${s.code}">${s.code} - ${s.name}</option>`)
    .join('');

  document.getElementById('asFilterExam').innerHTML += exams
    .map((e) => `<option value="${e.id}">${e.name} (${e.subjectCode})</option>`)
    .join('');

  ['asSearch', 'asFilterSubject', 'asFilterExam'].forEach((id) => {
    document.getElementById(id)?.addEventListener('input', renderSheets);
    document.getElementById(id)?.addEventListener('change', renderSheets);
  });

  document.getElementById('closeEvalModal').addEventListener('click', closeEvalModal);
  document.getElementById('cancelEvalModal').addEventListener('click', closeEvalModal);
  document.getElementById('evalForm').addEventListener('submit', saveEvaluation);

  renderSheets();
}

function renderSheets() {
  const q = (document.getElementById('asSearch').value || '').trim().toLowerCase();
  const subj = document.getElementById('asFilterSubject').value;
  const exam = document.getElementById('asFilterExam').value;

  const list = getData(STORAGE_KEYS.ANSWER_SHEETS).filter((a) => {
    const matchQ =
      !q ||
      a.studentName.toLowerCase().includes(q) ||
      a.studentId.toLowerCase().includes(q) ||
      a.id.toLowerCase().includes(q);
    const matchSubj = !subj || a.subjectCode === subj;
    const matchExam = !exam || a.examId === exam;
    return matchQ && matchSubj && matchExam;
  });

  const tbody = document.getElementById('answerSheetsBody');
  if (!list.length) {
    tbody.innerHTML = '<tr><td colspan="8" class="empty-state"><i class="fa-solid fa-file-signature"></i><div>No answer sheets found.</div></td></tr>';
    return;
  }

  tbody.innerHTML = list
    .map(
      (a) => `
    <tr>
      <td><strong>${a.id}</strong></td>
      <td><div class="fw-600">${a.studentName}</div><div class="text-muted" style="font-size:12px;">${a.studentId}</div></td>
      <td>${a.examName}</td>
      <td>${a.subjectCode} - ${a.subjectName}</td>
      <td>${a.submissionDate}</td>
      <td><strong>${a.marksObtained}</strong> / ${a.totalMarks}</td>
      <td><span class="badge ${statusBadgeClass(a.status)}">${a.status}</span></td>
      <td>
        <button class="btn btn-sm btn-primary" data-eval-id="${a.id}"><i class="fa-solid fa-pen-to-square"></i> Evaluate</button>
      </td>
    </tr>
  `
    )
    .join('');

  tbody.querySelectorAll('[data-eval-id]').forEach((b) =>
    b.addEventListener('click', () => openEvalModal(b.getAttribute('data-eval-id')))
  );
}

function openEvalModal(id) {
  activeSheetId = id;
  const sheet = getData(STORAGE_KEYS.ANSWER_SHEETS).find((x) => x.id === id);
  if (!sheet) return;

  document.getElementById('evalModalTitle').textContent = `Evaluate ${sheet.id} – ${sheet.studentName} (${sheet.studentId})`;
  const body = document.getElementById('evalModalBody');

  const responsesHtml = (sheet.responses || []).length
    ? sheet.responses
        .map(
          (r, idx) => `
      <div style="border:1px solid var(--border); border-radius:8px; padding:14px; margin-bottom:12px; background:var(--surface-alt);">
        <div class="fw-700 mb-2">Q${idx + 1}: ${r.question} <span class="badge badge-info">Max: ${r.maxMarks}</span></div>
        <div style="font-size:13px; margin-bottom:6px;"><strong>Student Answer:</strong> ${r.studentAnswer}</div>
        <div style="font-size:13px; margin-bottom:10px; color:var(--success);"><strong>Model Answer Key:</strong> ${r.correctAnswer}</div>
        <div class="form-group" style="max-width:200px;">
          <label class="form-label">Awarded Marks (0–${r.maxMarks})</label>
          <input type="number" class="form-control desc-mark-input" data-idx="${idx}" min="0" max="${r.maxMarks}" value="${r.awardedMarks || 0}" required />
        </div>
      </div>
    `
        )
        .join('')
    : '<p class="text-muted">Objective-only online submission. You can adjust descriptive bonus marks below if applicable.</p>';

  body.innerHTML = `
    <div class="form-grid mb-3">
      <div class="form-group">
        <label class="form-label">Objective / Auto-Graded Marks</label>
        <input type="number" id="evalObjMarks" class="form-control" value="${sheet.objectiveMarks}" min="0" max="100" />
      </div>
      <div class="form-group">
        <label class="form-label">Evaluation Status</label>
        <select id="evalStatus" class="form-control">
          <option value="Pending Evaluation" ${sheet.status === 'Pending Evaluation' ? 'selected' : ''}>Pending Evaluation</option>
          <option value="Evaluated" ${sheet.status === 'Evaluated' ? 'selected' : ''}>Evaluated</option>
        </select>
      </div>
    </div>
    ${responsesHtml}
  `;

  document.getElementById('evalModalBackdrop').classList.add('open');
}

function closeEvalModal() {
  document.getElementById('evalModalBackdrop').classList.remove('open');
}

function saveEvaluation(e) {
  e.preventDefault();
  const sheets = getData(STORAGE_KEYS.ANSWER_SHEETS);
  const idx = sheets.findIndex((x) => x.id === activeSheetId);
  if (idx === -1) return;

  const sheet = sheets[idx];
  const objMarks = Number(document.getElementById('evalObjMarks').value) || 0;
  let descMarks = 0;

  document.querySelectorAll('.desc-mark-input').forEach((inp) => {
    const rIdx = Number(inp.getAttribute('data-idx'));
    const val = Number(inp.value) || 0;
    if (sheet.responses[rIdx]) sheet.responses[rIdx].awardedMarks = val;
    descMarks += val;
  });

  sheet.objectiveMarks = objMarks;
  sheet.descriptiveMarks = descMarks;
  sheet.marksObtained = Math.min(sheet.totalMarks, objMarks + descMarks);
  sheet.status = document.getElementById('evalStatus').value;

  setData(STORAGE_KEYS.ANSWER_SHEETS, sheets);

  // Sync with Results if Evaluated
  if (sheet.status === 'Evaluated') {
    const results = getData(STORAGE_KEYS.RESULTS);
    const students = getData(STORAGE_KEYS.STUDENTS);
    const stu = students.find((s) => s.id === sheet.studentId);
    const threshold = Number(localStorage.getItem(STORAGE_KEYS.PASS_THRESHOLD) || 40);
    const { percentage, grade, status } = calculateGradeAndStatus(sheet.marksObtained, sheet.totalMarks, threshold);

    const existingIdx = results.findIndex((r) => r.studentId === sheet.studentId && r.examId === sheet.examId);
    const resObj = {
      id: existingIdx > -1 ? results[existingIdx].id : `RES-${Date.now().toString().slice(-4)}`,
      studentId: sheet.studentId,
      studentName: sheet.studentName,
      examId: sheet.examId,
      examName: sheet.examName,
      subjectCode: sheet.subjectCode,
      subjectName: sheet.subjectName,
      department: stu?.department || 'Computer Science',
      semester: stu?.semester || '4',
      internalMarks: Math.round(sheet.marksObtained * 0.25),
      externalMarks: Math.round(sheet.marksObtained * 0.75),
      totalMarks: sheet.totalMarks,
      marksObtained: sheet.marksObtained,
      passingMarks: threshold,
      percentage,
      grade,
      status,
      published: false,
    };

    if (existingIdx > -1) results[existingIdx] = resObj;
    else results.unshift(resObj);
    setData(STORAGE_KEYS.RESULTS, results);
  }

  logActivity(`Evaluated answer sheet ${sheet.id} (${sheet.studentName}: ${sheet.marksObtained}/${sheet.totalMarks})`, 'success');
  showToast('Answer sheet evaluation saved & synced with Results', 'success');
  closeEvalModal();
  renderSheets();
}
