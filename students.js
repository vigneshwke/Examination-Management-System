// =========================================================
// ExamPro – Student Management & Academic Profile Module
// =========================================================

import {
  requireAuth,
  renderAppShell,
  getData,
  setData,
  STORAGE_KEYS,
  makeAvatar,
  statusBadgeClass,
  showToast,
  logActivity,
} from './app.js';

const session = requireAuth(['admin', 'faculty']);
let editingStudentId = null;

if (session) {
  renderAppShell('students');
  initStudentsPage();
}

function initStudentsPage() {
  renderStudents();

  document.getElementById('studentSearch')?.addEventListener('input', renderStudents);
  document.getElementById('filterStudentDept')?.addEventListener('change', renderStudents);
  document.getElementById('filterStudentSem')?.addEventListener('change', renderStudents);
  document.getElementById('addStudentBtn')?.addEventListener('click', () => openStudentModal());
  document.getElementById('closeStudentModal')?.addEventListener('click', closeStudentModal);
  document.getElementById('cancelStudentModal')?.addEventListener('click', closeStudentModal);
  document.getElementById('closeProfileBackdrop')?.addEventListener('click', () => {
    document.getElementById('studentProfileBackdrop').classList.remove('open');
  });
  document.getElementById('studentForm')?.addEventListener('submit', handleStudentSubmit);
}

function renderStudents() {
  const q = (document.getElementById('studentSearch')?.value || '').trim().toLowerCase();
  const dept = document.getElementById('filterStudentDept')?.value || '';
  const sem = document.getElementById('filterStudentSem')?.value || '';

  const list = getData(STORAGE_KEYS.STUDENTS).filter((s) => {
    const matchQ =
      !q ||
      s.id.toLowerCase().includes(q) ||
      s.name.toLowerCase().includes(q) ||
      s.email.toLowerCase().includes(q);
    const matchDept = !dept || s.department === dept;
    const matchSem = !sem || s.semester === sem;
    return matchQ && matchDept && matchSem;
  });

  const tbody = document.getElementById('studentsTableBody');
  if (!list.length) {
    tbody.innerHTML = '<tr><td colspan="7" class="empty-state"><i class="fa-solid fa-user-graduate"></i><div>No students found.</div></td></tr>';
    return;
  }

  tbody.innerHTML = list
    .map(
      (s) => `
    <tr>
      <td>
        <div class="flex items-center gap-3">
          <img src="${s.photo}" alt="${s.name}" style="width:36px; height:36px; border-radius:50%; object-fit:cover;" />
          <div>
            <div class="fw-600">${s.name}</div>
            <div class="text-muted" style="font-size:12px;">DOB: ${s.dob}</div>
          </div>
        </div>
      </td>
      <td><strong>${s.id}</strong></td>
      <td>${s.department}</td>
      <td>Sem ${s.semester} • Sec ${s.section}</td>
      <td>${s.email}<br/><span class="text-muted" style="font-size:12px;">${s.phone}</span></td>
      <td>${s.academicYear}</td>
      <td>
        <div class="flex gap-2">
          <button class="btn-icon" data-view-stu="${s.id}" title="View Profile & History"><i class="fa-solid fa-eye"></i></button>
          <button class="btn-icon" data-edit-stu="${s.id}" title="Edit"><i class="fa-solid fa-pen"></i></button>
          <button class="btn-icon" data-del-stu="${s.id}" title="Delete"><i class="fa-solid fa-trash text-danger"></i></button>
        </div>
      </td>
    </tr>
  `
    )
    .join('');

  tbody.querySelectorAll('[data-view-stu]').forEach((b) =>
    b.addEventListener('click', () => viewStudentProfile(b.getAttribute('data-view-stu')))
  );
  tbody.querySelectorAll('[data-edit-stu]').forEach((b) =>
    b.addEventListener('click', () => openStudentModal(b.getAttribute('data-edit-stu')))
  );
  tbody.querySelectorAll('[data-del-stu]').forEach((b) =>
    b.addEventListener('click', () => deleteStudent(b.getAttribute('data-del-stu')))
  );
}

function viewStudentProfile(id) {
  const s = getData(STORAGE_KEYS.STUDENTS).find((x) => x.id === id);
  if (!s) return;
  const results = getData(STORAGE_KEYS.RESULTS).filter((r) => r.studentId === id);
  const avgPct = results.length
    ? Math.round((results.reduce((acc, r) => acc + r.percentage, 0) / results.length) * 10) / 10
    : 0;

  document.getElementById('profileModalTitle').textContent = `Academic Profile – ${s.name}`;
  document.getElementById('studentProfileBody').innerHTML = `
    <div style="display:flex; gap:18px; align-items:center; flex-wrap:wrap; padding-bottom:16px; border-bottom:1px solid var(--border);">
      <img src="${s.photo}" alt="${s.name}" style="width:72px; height:84px; border-radius:8px; object-fit:cover; border:1px solid var(--border);" />
      <div>
        <h3 style="margin-bottom:4px;">${s.name}</h3>
        <div class="text-muted">${s.id} • ${s.department} • Semester ${s.semester} (Sec ${s.section})</div>
        <div class="text-muted" style="font-size:12.5px; margin-top:4px;">${s.email} • ${s.phone}</div>
      </div>
      <div style="margin-left:auto; text-align:right;">
        <div class="text-muted" style="font-size:12px;">Overall Average</div>
        <div style="font-size:24px; font-weight:800; color:var(--primary);">${avgPct}%</div>
      </div>
    </div>

    <h4 class="mt-4 mb-3">Examination History &amp; Performance</h4>
    ${
      results.length
        ? `<div class="table-wrapper">
            <table class="data-table">
              <thead><tr><th>Exam</th><th>Subject</th><th>Marks</th><th>Grade</th><th>Status</th></tr></thead>
              <tbody>
                ${results
                  .map(
                    (r) => `<tr>
                    <td>${r.examName}</td>
                    <td>${r.subjectCode} - ${r.subjectName}</td>
                    <td>${r.marksObtained}/${r.totalMarks} (${r.percentage}%)</td>
                    <td><strong>${r.grade}</strong></td>
                    <td><span class="badge ${statusBadgeClass(r.status)}">${r.status}</span></td>
                  </tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          </div>`
        : '<div class="empty-state">No examination records found for this student yet.</div>'
    }
  `;
  document.getElementById('studentProfileBackdrop').classList.add('open');
}

function openStudentModal(id = null) {
  editingStudentId = id;
  document.getElementById('studentFormError').textContent = '';
  const students = getData(STORAGE_KEYS.STUDENTS);

  if (id) {
    const s = students.find((x) => x.id === id);
    if (!s) return;
    document.getElementById('studentModalTitle').textContent = `Edit Student (${s.id})`;
    document.getElementById('stuId').value = s.id;
    document.getElementById('stuId').readOnly = true;
    document.getElementById('stuName').value = s.name;
    document.getElementById('stuEmail').value = s.email;
    document.getElementById('stuPhone').value = s.phone;
    document.getElementById('stuDept').value = s.department;
    document.getElementById('stuSem').value = s.semester;
    document.getElementById('stuSection').value = s.section;
    document.getElementById('stuDob').value = s.dob;
    document.getElementById('stuYear').value = s.academicYear;
  } else {
    document.getElementById('studentModalTitle').textContent = 'Add New Student';
    document.getElementById('studentForm').reset();
    document.getElementById('stuId').readOnly = false;
  }
  document.getElementById('studentModalBackdrop').classList.add('open');
}

function closeStudentModal() {
  document.getElementById('studentModalBackdrop').classList.remove('open');
}

function handleStudentSubmit(e) {
  e.preventDefault();
  const id = document.getElementById('stuId').value.trim().toUpperCase();
  const name = document.getElementById('stuName').value.trim();
  const email = document.getElementById('stuEmail').value.trim();
  const phone = document.getElementById('stuPhone').value.trim();
  const department = document.getElementById('stuDept').value;
  const semester = document.getElementById('stuSem').value;
  const section = document.getElementById('stuSection').value;
  const dob = document.getElementById('stuDob').value;
  const academicYear = document.getElementById('stuYear').value.trim();

  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const students = getData(STORAGE_KEYS.STUDENTS);
  const existing = students.find((x) => x.id === id);
  const record = {
    id,
    name,
    email,
    phone,
    department,
    semester,
    section,
    dob,
    academicYear,
    photo: existing?.photo || makeAvatar(initials, '#DC2626'),
  };

  if (editingStudentId) {
    const idx = students.findIndex((x) => x.id === editingStudentId);
    if (idx > -1) students[idx] = record;
    logActivity(`Updated student profile ${id} (${name})`, 'info');
    showToast('Student updated successfully', 'success');
  } else {
    if (students.some((x) => x.id === id)) {
      document.getElementById('studentFormError').textContent = 'Student ID already exists.';
      return;
    }
    students.unshift(record);
    logActivity(`Added new student ${id} (${name})`, 'success');
    showToast('Student added successfully', 'success');
  }

  setData(STORAGE_KEYS.STUDENTS, students);
  closeStudentModal();
  renderStudents();
}

function deleteStudent(id) {
  if (!confirm(`Delete student ${id}?`)) return;
  const students = getData(STORAGE_KEYS.STUDENTS).filter((x) => x.id !== id);
  setData(STORAGE_KEYS.STUDENTS, students);
  logActivity(`Deleted student ${id}`, 'danger');
  showToast('Student deleted', 'warning');
  renderStudents();
}
