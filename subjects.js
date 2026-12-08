// =========================================================
// ExamPro – Subject Management Module
// =========================================================

import {
  requireAuth,
  renderAppShell,
  getData,
  setData,
  STORAGE_KEYS,
  showToast,
  logActivity,
} from './app.js';

const session = requireAuth(['admin', 'faculty']);
let editingCode = null;

if (session) {
  renderAppShell('subjects');
  initSubjectsPage();
}

function initSubjectsPage() {
  renderSubjects();

  document.getElementById('subjectSearch')?.addEventListener('input', renderSubjects);
  document.getElementById('filterSubjectDept')?.addEventListener('change', renderSubjects);
  document.getElementById('addSubjectBtn')?.addEventListener('click', () => openSubjectModal());
  document.getElementById('closeSubjectModal')?.addEventListener('click', closeSubjectModal);
  document.getElementById('cancelSubjectModal')?.addEventListener('click', closeSubjectModal);
  document.getElementById('closeSubjectDetails')?.addEventListener('click', () => {
    document.getElementById('subjectDetailsBackdrop').classList.remove('open');
  });
  document.getElementById('subjectForm')?.addEventListener('submit', handleSubjectSubmit);
}

function renderSubjects() {
  const q = (document.getElementById('subjectSearch')?.value || '').trim().toLowerCase();
  const dept = document.getElementById('filterSubjectDept')?.value || '';

  const list = getData(STORAGE_KEYS.SUBJECTS).filter((s) => {
    const matchQ =
      !q ||
      s.code.toLowerCase().includes(q) ||
      s.name.toLowerCase().includes(q) ||
      s.faculty.toLowerCase().includes(q);
    const matchDept = !dept || s.department === dept;
    return matchQ && matchDept;
  });

  const tbody = document.getElementById('subjectsTableBody');
  if (!list.length) {
    tbody.innerHTML = '<tr><td colspan="7" class="empty-state"><i class="fa-solid fa-book"></i><div>No subjects found.</div></td></tr>';
    return;
  }

  tbody.innerHTML = list
    .map(
      (s) => `
    <tr>
      <td><strong>${s.code}</strong></td>
      <td><div class="fw-600">${s.name}</div></td>
      <td>${s.department}</td>
      <td>Sem ${s.semester} • ${s.credits} Cr</td>
      <td>${s.faculty}</td>
      <td>${s.totalMarks} <span class="text-muted">(${s.internalMarks} / ${s.externalMarks} / Pass: ${s.passingMarks})</span></td>
      <td>
        <div class="flex gap-2">
          <button class="btn-icon" data-view-subj="${s.code}" title="View Syllabus & Pattern"><i class="fa-solid fa-eye"></i></button>
          <button class="btn-icon" data-edit-subj="${s.code}" title="Edit"><i class="fa-solid fa-pen"></i></button>
          <button class="btn-icon" data-del-subj="${s.code}" title="Delete"><i class="fa-solid fa-trash text-danger"></i></button>
        </div>
      </td>
    </tr>
  `
    )
    .join('');

  tbody.querySelectorAll('[data-view-subj]').forEach((b) =>
    b.addEventListener('click', () => viewSubjectDetails(b.getAttribute('data-view-subj')))
  );
  tbody.querySelectorAll('[data-edit-subj]').forEach((b) =>
    b.addEventListener('click', () => openSubjectModal(b.getAttribute('data-edit-subj')))
  );
  tbody.querySelectorAll('[data-del-subj]').forEach((b) =>
    b.addEventListener('click', () => deleteSubject(b.getAttribute('data-del-subj')))
  );
}

function viewSubjectDetails(code) {
  const s = getData(STORAGE_KEYS.SUBJECTS).find((x) => x.code === code);
  if (!s) return;
  document.getElementById('detailSubjTitle').textContent = `${s.code} – ${s.name}`;
  document.getElementById('subjectDetailsBody').innerHTML = `
    <div style="display:grid; gap:12px;">
      <div><strong>Department:</strong> ${s.department} (Semester ${s.semester})</div>
      <div><strong>Faculty In-Charge:</strong> ${s.faculty}</div>
      <div><strong>Credits:</strong> ${s.credits}</div>
      <div><strong>Marks Distribution:</strong> Total ${s.totalMarks} (Internal: ${s.internalMarks}, External: ${s.externalMarks}, Passing: ${s.passingMarks})</div>
      <div><strong>Exam Pattern:</strong><p class="text-muted mt-2">${s.pattern || 'Standard University Pattern'}</p></div>
      <div><strong>Syllabus Description:</strong><p class="text-muted mt-2">${s.syllabus}</p></div>
    </div>
  `;
  document.getElementById('subjectDetailsBackdrop').classList.add('open');
}

function openSubjectModal(code = null) {
  editingCode = code;
  document.getElementById('subjectFormError').textContent = '';
  const subjects = getData(STORAGE_KEYS.SUBJECTS);
  if (code) {
    const s = subjects.find((x) => x.code === code);
    if (!s) return;
    document.getElementById('subjectModalTitle').textContent = `Edit Subject (${s.code})`;
    document.getElementById('subjCode').value = s.code;
    document.getElementById('subjCode').readOnly = true;
    document.getElementById('subjName').value = s.name;
    document.getElementById('subjDept').value = s.department;
    document.getElementById('subjSem').value = s.semester;
    document.getElementById('subjCredits').value = s.credits;
    document.getElementById('subjFaculty').value = s.faculty;
    document.getElementById('subjInternal').value = s.internalMarks;
    document.getElementById('subjExternal').value = s.externalMarks;
    document.getElementById('subjPass').value = s.passingMarks;
    document.getElementById('subjPattern').value = s.pattern || '';
    document.getElementById('subjSyllabus').value = s.syllabus;
  } else {
    document.getElementById('subjectModalTitle').textContent = 'Add New Subject';
    document.getElementById('subjectForm').reset();
    document.getElementById('subjCode').readOnly = false;
  }
  document.getElementById('subjectModalBackdrop').classList.add('open');
}

function closeSubjectModal() {
  document.getElementById('subjectModalBackdrop').classList.remove('open');
}

function handleSubjectSubmit(e) {
  e.preventDefault();
  const code = document.getElementById('subjCode').value.trim().toUpperCase();
  const name = document.getElementById('subjName').value.trim();
  const department = document.getElementById('subjDept').value;
  const semester = document.getElementById('subjSem').value;
  const credits = Number(document.getElementById('subjCredits').value);
  const faculty = document.getElementById('subjFaculty').value.trim();
  const internalMarks = Number(document.getElementById('subjInternal').value);
  const externalMarks = Number(document.getElementById('subjExternal').value);
  const totalMarks = internalMarks + externalMarks;
  const passingMarks = Number(document.getElementById('subjPass').value);
  const pattern = document.getElementById('subjPattern').value.trim();
  const syllabus = document.getElementById('subjSyllabus').value.trim();

  if (passingMarks >= totalMarks) {
    document.getElementById('subjectFormError').textContent = 'Passing marks must be less than total marks.';
    return;
  }

  const subjects = getData(STORAGE_KEYS.SUBJECTS);
  const record = { code, name, department, semester, credits, faculty, totalMarks, internalMarks, externalMarks, passingMarks, pattern, syllabus };

  if (editingCode) {
    const idx = subjects.findIndex((x) => x.code === editingCode);
    if (idx > -1) subjects[idx] = record;
    logActivity(`Updated subject ${code} - ${name}`, 'info');
    showToast('Subject updated successfully', 'success');
  } else {
    if (subjects.some((x) => x.code === code)) {
      document.getElementById('subjectFormError').textContent = 'Subject code already exists.';
      return;
    }
    subjects.push(record);
    logActivity(`Added new subject ${code} - ${name}`, 'success');
    showToast('Subject added successfully', 'success');
  }

  setData(STORAGE_KEYS.SUBJECTS, subjects);
  closeSubjectModal();
  renderSubjects();
}

function deleteSubject(code) {
  if (!confirm(`Delete subject ${code}?`)) return;
  const subjects = getData(STORAGE_KEYS.SUBJECTS).filter((x) => x.code !== code);
  setData(STORAGE_KEYS.SUBJECTS, subjects);
  logActivity(`Deleted subject ${code}`, 'danger');
  showToast('Subject deleted', 'warning');
  renderSubjects();
}
