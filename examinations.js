// =========================================================
// ExamPro – Examination Scheduling & Calendar Timetable
// =========================================================

import {
  requireAuth,
  renderAppShell,
  getData,
  setData,
  STORAGE_KEYS,
  statusBadgeClass,
  showToast,
  logActivity,
  pushNotification,
} from './app.js';

const session = requireAuth(['admin', 'faculty', 'student']);
let editingExamId = null;
let isCalendarView = false;
let calDate = new Date(2026, 11, 1); // December 2026

if (session) {
  renderAppShell('examinations');
  initExaminationsPage();
}

function initExaminationsPage() {
  const canEdit = session.role === 'admin' || session.role === 'faculty';
  if (!canEdit) {
    document.getElementById('addExamBtn').style.display = 'none';
    document.getElementById('sendReminderBtn').style.display = 'none';
  }

  populateSubjectsDropdown();
  renderExams();

  // Filters
  ['examSearch', 'filterExamType', 'filterExamStatus', 'filterExamDate'].forEach((id) => {
    document.getElementById(id)?.addEventListener('input', renderExams);
    document.getElementById(id)?.addEventListener('change', renderExams);
  });

  document.getElementById('resetExamFilters')?.addEventListener('click', () => {
    document.getElementById('examSearch').value = '';
    document.getElementById('filterExamType').value = '';
    document.getElementById('filterExamStatus').value = '';
    document.getElementById('filterExamDate').value = '';
    renderExams();
  });

  // View Toggle
  document.getElementById('toggleViewBtn')?.addEventListener('click', () => {
    isCalendarView = !isCalendarView;
    document.getElementById('examTableCard').style.display = isCalendarView ? 'none' : 'block';
    document.getElementById('examCalendarCard').style.display = isCalendarView ? 'block' : 'none';
    document.getElementById('toggleViewBtn').innerHTML = isCalendarView
      ? '<i class="fa-solid fa-table"></i> Table View'
      : '<i class="fa-solid fa-calendar"></i> Calendar View';
    if (isCalendarView) renderCalendar();
  });

  document.getElementById('prevMonthBtn')?.addEventListener('click', () => {
    calDate.setMonth(calDate.getMonth() - 1);
    renderCalendar();
  });
  document.getElementById('nextMonthBtn')?.addEventListener('click', () => {
    calDate.setMonth(calDate.getMonth() + 1);
    renderCalendar();
  });

  // Simulated Email Reminders
  document.getElementById('sendReminderBtn')?.addEventListener('click', () => {
    const upcoming = getData(STORAGE_KEYS.EXAMS).filter((e) => e.status === 'Scheduled').length;
    pushNotification('Email Reminders Sent', `Dispatched simulated exam reminders for ${upcoming} scheduled examinations.`);
    logActivity(`Sent email reminders for ${upcoming} scheduled examinations`, 'info');
    showToast(`Simulated email reminders sent for ${upcoming} upcoming exams`, 'success');
  });

  // Modal open/close
  document.getElementById('addExamBtn')?.addEventListener('click', () => openExamModal());
  document.getElementById('closeExamModal')?.addEventListener('click', closeExamModal);
  document.getElementById('cancelExamModal')?.addEventListener('click', closeExamModal);

  // Exam templates
  document.querySelectorAll('[data-template]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tpl = btn.getAttribute('data-template');
      if (tpl === 'final') {
        document.getElementById('examType').value = 'Final Examination';
        document.getElementById('examStart').value = '09:30';
        document.getElementById('examEnd').value = '12:30';
        document.getElementById('examTotalMarks').value = 100;
        document.getElementById('examPassMarks').value = 40;
      } else if (tpl === 'mid') {
        document.getElementById('examType').value = 'Mid-Term Examination';
        document.getElementById('examStart').value = '10:00';
        document.getElementById('examEnd').value = '11:30';
        document.getElementById('examTotalMarks').value = 50;
        document.getElementById('examPassMarks').value = 20;
      } else if (tpl === 'online') {
        document.getElementById('examType').value = 'Online Examination';
        document.getElementById('examStart').value = '14:00';
        document.getElementById('examEnd').value = '15:00';
        document.getElementById('examHall').value = 'CS Lab - 1';
        document.getElementById('examTotalMarks').value = 100;
        document.getElementById('examPassMarks').value = 40;
      }
      showToast('Applied exam template', 'info');
    });
  });

  document.getElementById('examForm')?.addEventListener('submit', handleExamSubmit);
}

function populateSubjectsDropdown() {
  const subjects = getData(STORAGE_KEYS.SUBJECTS);
  const sel = document.getElementById('examSubject');
  if (!sel) return;
  sel.innerHTML = subjects
    .map((s) => `<option value="${s.code}">${s.code} - ${s.name}</option>`)
    .join('');

  sel.addEventListener('change', () => {
    const match = subjects.find((s) => s.code === sel.value);
    if (match) {
      document.getElementById('examDept').value = match.department;
      document.getElementById('examSem').value = match.semester;
    }
  });
}

function getFilteredExams() {
  const q = (document.getElementById('examSearch')?.value || '').trim().toLowerCase();
  const type = document.getElementById('filterExamType')?.value || '';
  const status = document.getElementById('filterExamStatus')?.value || '';
  const date = document.getElementById('filterExamDate')?.value || '';

  return getData(STORAGE_KEYS.EXAMS).filter((e) => {
    const matchQ =
      !q ||
      e.id.toLowerCase().includes(q) ||
      e.name.toLowerCase().includes(q) ||
      e.subjectName.toLowerCase().includes(q) ||
      e.subjectCode.toLowerCase().includes(q) ||
      e.hall.toLowerCase().includes(q);
    const matchType = !type || e.examType === type;
    const matchStatus = !status || e.status === status;
    const matchDate = !date || e.date === date;
    return matchQ && matchType && matchStatus && matchDate;
  });
}

function renderExams() {
  const list = getFilteredExams();
  const tbody = document.getElementById('examsTableBody');
  const canEdit = session.role === 'admin' || session.role === 'faculty';

  if (!list.length) {
    tbody.innerHTML = '<tr><td colspan="9" class="empty-state"><i class="fa-solid fa-calendar-xmark"></i><div>No examinations match your criteria.</div></td></tr>';
    return;
  }

  tbody.innerHTML = list
    .map(
      (e) => `
    <tr>
      <td><strong>${e.id}</strong></td>
      <td>
        <div class="fw-600">${e.subjectCode} - ${e.subjectName}</div>
        <div class="text-muted" style="font-size:12px;">${e.name}</div>
      </td>
      <td>${e.department}<br/><span class="text-muted" style="font-size:12px;">Sem ${e.semester}</span></td>
      <td>${e.examType}</td>
      <td>${e.date}<br/><span class="text-muted" style="font-size:12px;">${e.startTime} - ${e.endTime} (${e.duration}m)</span></td>
      <td>${e.totalMarks} <span class="text-muted">(${e.passingMarks})</span></td>
      <td>${e.hall}</td>
      <td><span class="badge ${statusBadgeClass(e.status)}">${e.status}</span></td>
      <td class="no-print">
        ${
          canEdit
            ? `<div class="flex gap-2">
                <button class="btn-icon" data-edit-exam="${e.id}" title="Edit"><i class="fa-solid fa-pen"></i></button>
                <button class="btn-icon" data-del-exam="${e.id}" title="Delete"><i class="fa-solid fa-trash text-danger"></i></button>
              </div>`
            : '<span class="text-muted">View Only</span>'
        }
      </td>
    </tr>
  `
    )
    .join('');

  tbody.querySelectorAll('[data-edit-exam]').forEach((btn) => {
    btn.addEventListener('click', () => openExamModal(btn.getAttribute('data-edit-exam')));
  });
  tbody.querySelectorAll('[data-del-exam]').forEach((btn) => {
    btn.addEventListener('click', () => deleteExam(btn.getAttribute('data-del-exam')));
  });

  if (isCalendarView) renderCalendar();
}

function openExamModal(id = null) {
  editingExamId = id;
  document.getElementById('examFormError').textContent = '';
  const exams = getData(STORAGE_KEYS.EXAMS);

  if (id) {
    const ex = exams.find((x) => x.id === id);
    if (!ex) return;
    document.getElementById('examModalTitle').textContent = `Edit Examination (${ex.id})`;
    document.getElementById('examId').value = ex.id;
    document.getElementById('examId').readOnly = true;
    document.getElementById('examName').value = ex.name;
    document.getElementById('examSubject').value = ex.subjectCode;
    document.getElementById('examDept').value = ex.department;
    document.getElementById('examSem').value = ex.semester;
    document.getElementById('examType').value = ex.examType;
    document.getElementById('examDate').value = ex.date;
    document.getElementById('examHall').value = ex.hall;
    document.getElementById('examStart').value = ex.startTime;
    document.getElementById('examEnd').value = ex.endTime;
    document.getElementById('examTotalMarks').value = ex.totalMarks;
    document.getElementById('examPassMarks').value = ex.passingMarks;
    document.getElementById('examStatus').value = ex.status;
  } else {
    document.getElementById('examModalTitle').textContent = 'Schedule New Examination';
    document.getElementById('examForm').reset();
    document.getElementById('examId').readOnly = false;
    document.getElementById('examId').value = `EXM-2026-00${exams.length + 1}`;
    document.getElementById('examTotalMarks').value = 100;
    document.getElementById('examPassMarks').value = 40;
  }

  document.getElementById('examModalBackdrop').classList.add('open');
}

function closeExamModal() {
  document.getElementById('examModalBackdrop').classList.remove('open');
}

function timeToMinutes(t) {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
}

function handleExamSubmit(e) {
  e.preventDefault();
  const errEl = document.getElementById('examFormError');
  const id = document.getElementById('examId').value.trim();
  const name = document.getElementById('examName').value.trim();
  const subjectCode = document.getElementById('examSubject').value;
  const subjects = getData(STORAGE_KEYS.SUBJECTS);
  const subjObj = subjects.find((s) => s.code === subjectCode);
  const subjectName = subjObj ? subjObj.name : subjectCode;
  const department = document.getElementById('examDept').value;
  const semester = document.getElementById('examSem').value;
  const examType = document.getElementById('examType').value;
  const date = document.getElementById('examDate').value;
  const hall = document.getElementById('examHall').value;
  const startTime = document.getElementById('examStart').value;
  const endTime = document.getElementById('examEnd').value;
  const totalMarks = Number(document.getElementById('examTotalMarks').value);
  const passingMarks = Number(document.getElementById('examPassMarks').value);
  const status = document.getElementById('examStatus').value;

  const startMin = timeToMinutes(startTime);
  const endMin = timeToMinutes(endTime);
  if (endMin <= startMin) {
    errEl.textContent = 'End time must be after start time.';
    return;
  }
  if (passingMarks >= totalMarks) {
    errEl.textContent = 'Passing marks must be less than total marks.';
    return;
  }
  if (!date || isNaN(Date.parse(date))) {
    errEl.textContent = 'Please provide a valid examination date.';
    return;
  }

  const exams = getData(STORAGE_KEYS.EXAMS);
  // Check overlapping schedule for the same hall & date
  const conflict = exams.find((ex) => {
    if (ex.id === editingExamId) return false;
    if (ex.status === 'Cancelled') return false;
    if (ex.date !== date || ex.hall !== hall) return false;
    const exStart = timeToMinutes(ex.startTime);
    const exEnd = timeToMinutes(ex.endTime);
    return startMin < exEnd && endMin > exStart;
  });

  if (conflict) {
    errEl.textContent = `Schedule conflict: ${hall} is already booked on ${date} (${conflict.startTime}–${conflict.endTime}) for ${conflict.subjectCode}.`;
    showToast('Hall schedule conflict detected!', 'danger');
    return;
  }

  const record = {
    id,
    name,
    subjectCode,
    subjectName,
    department,
    semester,
    examType,
    date,
    startTime,
    endTime,
    duration: endMin - startMin,
    totalMarks,
    passingMarks,
    hall,
    status,
  };

  if (editingExamId) {
    const idx = exams.findIndex((x) => x.id === editingExamId);
    if (idx > -1) exams[idx] = record;
    logActivity(`Updated examination ${id} (${subjectCode})`, 'info');
    showToast('Examination updated successfully', 'success');
  } else {
    if (exams.some((x) => x.id === id)) {
      errEl.textContent = 'Exam ID already exists. Please use a unique ID.';
      return;
    }
    exams.unshift(record);
    logActivity(`Scheduled new examination ${id} (${subjectCode}) on ${date}`, 'warning');
    showToast('Examination scheduled successfully', 'success');
  }

  setData(STORAGE_KEYS.EXAMS, exams);
  closeExamModal();
  renderExams();
}

function deleteExam(id) {
  if (!confirm(`Delete examination ${id}?`)) return;
  const exams = getData(STORAGE_KEYS.EXAMS).filter((x) => x.id !== id);
  setData(STORAGE_KEYS.EXAMS, exams);
  logActivity(`Deleted examination ${id}`, 'danger');
  showToast('Examination deleted', 'warning');
  renderExams();
}

function renderCalendar() {
  const year = calDate.getFullYear();
  const month = calDate.getMonth();
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  document.getElementById('calendarMonthLabel').textContent = `${monthNames[month]} ${year}`;

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const exams = getData(STORAGE_KEYS.EXAMS);

  const dayHeaders = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
    .map((d) => `<div class="calendar-day-header">${d}</div>`)
    .join('');

  let cells = '';
  for (let i = 0; i < firstDay; i++) {
    cells += '<div class="calendar-cell other-month"></div>';
  }
  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const dayExams = exams.filter((e) => e.date === dateStr);
    cells += `
      <div class="calendar-cell">
        <div class="calendar-date-num">${day}</div>
        ${dayExams
          .map(
            (ex) => `<div class="calendar-event" title="${ex.subjectCode} - ${ex.subjectName} (${ex.startTime} • ${ex.hall})">${ex.subjectCode} ${ex.startTime}</div>`
          )
          .join('')}
      </div>
    `;
  }

  document.getElementById('calendarGrid').innerHTML = dayHeaders + cells;
}
