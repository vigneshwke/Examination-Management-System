// =========================================================
// ExamPro – Result Processing, Grade Calculation & Merit List
// =========================================================

import {
  requireAuth,
  renderAppShell,
  getData,
  setData,
  STORAGE_KEYS,
  calculateGradeAndStatus,
  statusBadgeClass,
  showToast,
  logActivity,
  pushNotification,
} from './app.js';

const session = requireAuth(['admin', 'faculty', 'student']);

if (session) {
  renderAppShell('results');
  initResultsPage();
}

function initResultsPage() {
  const canEdit = session.role === 'admin' || session.role === 'faculty';
  if (!canEdit) {
    document.getElementById('publishAllBtn').style.display = 'none';
    document.getElementById('addResultBtn').style.display = 'none';
    document.getElementById('passConfigBox').style.display = 'none';
  }

  document.getElementById('passThresholdInput').value = localStorage.getItem(STORAGE_KEYS.PASS_THRESHOLD) || '40';

  const subjects = getData(STORAGE_KEYS.SUBJECTS);
  const students = getData(STORAGE_KEYS.STUDENTS);
  const exams = getData(STORAGE_KEYS.EXAMS);

  document.getElementById('resFilterSubject').innerHTML += subjects
    .map((s) => `<option value="${s.code}">${s.code} - ${s.name}</option>`)
    .join('');

  document.getElementById('resStudent').innerHTML = students
    .map((s) => `<option value="${s.id}">${s.id} - ${s.name}</option>`)
    .join('');
  document.getElementById('resSubject').innerHTML = subjects
    .map((s) => `<option value="${s.code}">${s.code} - ${s.name}</option>`)
    .join('');
  document.getElementById('resExam').innerHTML = exams
    .map((e) => `<option value="${e.id}">${e.name}</option>`)
    .join('');

  ['resSearch', 'resFilterSubject', 'resFilterDept'].forEach((id) => {
    document.getElementById(id)?.addEventListener('input', renderResults);
    document.getElementById(id)?.addEventListener('change', renderResults);
  });

  document.getElementById('applyPassBtn')?.addEventListener('click', recalculateAllResults);
  document.getElementById('publishAllBtn')?.addEventListener('click', publishAllPending);
  document.getElementById('meritListBtn')?.addEventListener('click', openMeritList);
  document.getElementById('closeMeritModal')?.addEventListener('click', () => {
    document.getElementById('meritModalBackdrop').classList.remove('open');
  });

  document.getElementById('addResultBtn')?.addEventListener('click', () => {
    document.getElementById('resultModalBackdrop').classList.add('open');
  });
  document.getElementById('closeResultModal')?.addEventListener('click', () => {
    document.getElementById('resultModalBackdrop').classList.remove('open');
  });
  document.getElementById('cancelResultModal')?.addEventListener('click', () => {
    document.getElementById('resultModalBackdrop').classList.remove('open');
  });
  document.getElementById('resultForm')?.addEventListener('submit', handleAddResult);

  renderResults();
}

function renderResults() {
  const q = (document.getElementById('resSearch').value || '').trim().toLowerCase();
  const subj = document.getElementById('resFilterSubject').value;
  const dept = document.getElementById('resFilterDept').value;
  const isStudent = session.role === 'student';

  const list = getData(STORAGE_KEYS.RESULTS).filter((r) => {
    if (isStudent && !r.published) return false;
    const matchQ = !q || r.studentName.toLowerCase().includes(q) || r.studentId.toLowerCase().includes(q);
    const matchSubj = !subj || r.subjectCode === subj;
    const matchDept = !dept || r.department === dept;
    return matchQ && matchSubj && matchDept;
  });

  const tbody = document.getElementById('resultsTableBody');
  if (!list.length) {
    tbody.innerHTML = '<tr><td colspan="9" class="empty-state"><i class="fa-solid fa-square-poll-vertical"></i><div>No results found.</div></td></tr>';
    return;
  }

  tbody.innerHTML = list
    .map(
      (r) => `
    <tr>
      <td class="fw-600">${r.studentName}</td>
      <td><strong>${r.studentId}</strong></td>
      <td>${r.subjectCode} - ${r.subjectName}</td>
      <td>${r.totalMarks}</td>
      <td><strong>${r.marksObtained}</strong></td>
      <td>${r.percentage}%</td>
      <td><strong>${r.grade}</strong></td>
      <td><span class="badge ${statusBadgeClass(r.status)}">${r.status}</span></td>
      <td>
        ${
          r.published
            ? '<span class="badge badge-success">Published</span>'
            : `<button class="btn btn-sm btn-warning" data-pub-id="${r.id}">Publish</button>`
        }
      </td>
    </tr>
  `
    )
    .join('');

  tbody.querySelectorAll('[data-pub-id]').forEach((b) => {
    b.addEventListener('click', () => {
      const id = b.getAttribute('data-pub-id');
      const results = getData(STORAGE_KEYS.RESULTS);
      const item = results.find((x) => x.id === id);
      if (item) {
        item.published = true;
        setData(STORAGE_KEYS.RESULTS, results);
        logActivity(`Published result ${id} for ${item.studentName}`, 'success');
        showToast('Result published', 'success');
        renderResults();
      }
    });
  });
}

function recalculateAllResults() {
  const threshold = Number(document.getElementById('passThresholdInput').value) || 40;
  localStorage.setItem(STORAGE_KEYS.PASS_THRESHOLD, String(threshold));
  const results = getData(STORAGE_KEYS.RESULTS).map((r) => {
    const calc = calculateGradeAndStatus(r.marksObtained, r.totalMarks, threshold);
    return { ...r, passingMarks: threshold, ...calc };
  });
  setData(STORAGE_KEYS.RESULTS, results);
  logActivity(`Recalculated all results with passing threshold ${threshold}`, 'info');
  showToast(`Results recalculated (Passing marks: ${threshold})`, 'success');
  renderResults();
}

function publishAllPending() {
  const results = getData(STORAGE_KEYS.RESULTS);
  let count = 0;
  results.forEach((r) => {
    if (!r.published) {
      r.published = true;
      count++;
    }
  });
  setData(STORAGE_KEYS.RESULTS, results);
  if (count > 0) {
    pushNotification('Results Published', `${count} pending examination results have been published.`);
    logActivity(`Published ${count} pending examination results`, 'success');
    showToast(`Published ${count} pending results`, 'success');
  } else {
    showToast('No pending results to publish', 'info');
  }
  renderResults();
}

function handleAddResult(e) {
  e.preventDefault();
  const stuId = document.getElementById('resStudent').value;
  const subjCode = document.getElementById('resSubject').value;
  const examId = document.getElementById('resExam').value;
  const internalMarks = Number(document.getElementById('resInternal').value);
  const externalMarks = Number(document.getElementById('resExternal').value);
  const published = document.getElementById('resPublish').value === 'true';

  const stu = getData(STORAGE_KEYS.STUDENTS).find((s) => s.id === stuId);
  const subj = getData(STORAGE_KEYS.SUBJECTS).find((s) => s.code === subjCode);
  const exam = getData(STORAGE_KEYS.EXAMS).find((x) => x.id === examId);

  const totalMarks = 100;
  const marksObtained = internalMarks + externalMarks;
  const threshold = Number(localStorage.getItem(STORAGE_KEYS.PASS_THRESHOLD) || 40);
  const { percentage, grade, status } = calculateGradeAndStatus(marksObtained, totalMarks, threshold);

  const results = getData(STORAGE_KEYS.RESULTS);
  results.unshift({
    id: `RES-${Date.now().toString().slice(-4)}`,
    studentId: stu.id,
    studentName: stu.name,
    examId: exam.id,
    examName: exam.name,
    subjectCode: subj.code,
    subjectName: subj.name,
    department: stu.department,
    semester: stu.semester,
    internalMarks,
    externalMarks,
    totalMarks,
    marksObtained,
    passingMarks: threshold,
    percentage,
    grade,
    status,
    published,
  });

  setData(STORAGE_KEYS.RESULTS, results);
  logActivity(`Processed result for ${stu.name} (${subj.code}: ${marksObtained}%)`, 'success');
  showToast('Result processed and saved', 'success');
  document.getElementById('resultModalBackdrop').classList.remove('open');
  renderResults();
}

function openMeritList() {
  const merit = getData(STORAGE_KEYS.RESULTS)
    .filter((r) => r.published && r.status !== 'Failed')
    .sort((a, b) => b.percentage - a.percentage)
    .slice(0, 10);

  document.getElementById('meritModalBody').innerHTML = merit.length
    ? `<div class="table-wrapper">
        <table class="data-table">
          <thead><tr><th>Rank</th><th>Register No</th><th>Student Name</th><th>Department</th><th>Subject</th><th>Score</th><th>Grade</th></tr></thead>
          <tbody>
            ${merit
              .map(
                (r, idx) => `<tr>
              <td><span class="badge ${idx < 3 ? 'badge-danger' : 'badge-info'}">#${idx + 1}</span></td>
              <td><strong>${r.studentId}</strong></td>
              <td class="fw-600">${r.studentName}</td>
              <td>${r.department}</td>
              <td>${r.subjectCode}</td>
              <td><strong>${r.percentage}%</strong></td>
              <td><span class="badge badge-success">${r.grade}</span></td>
            </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>`
    : '<div class="empty-state">No merit records available.</div>';

  document.getElementById('meritModalBackdrop').classList.add('open');
}
