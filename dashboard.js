// =========================================================
// ExamPro – Dynamic Dashboard & Interactive Analytics
// =========================================================

import Chart from 'chart.js/auto';
import {
  requireAuth,
  renderAppShell,
  getData,
  STORAGE_KEYS,
  statusBadgeClass,
} from './app.js';

const session = requireAuth(['admin', 'faculty', 'student']);
if (session) {
  renderAppShell('dashboard');
  initDashboard(session);
}

function initDashboard(user) {
  const students = getData(STORAGE_KEYS.STUDENTS);
  const exams = getData(STORAGE_KEYS.EXAMS);
  const results = getData(STORAGE_KEYS.RESULTS);
  const activities = getData(STORAGE_KEYS.ACTIVITIES);

  // Role-specific header & quick actions
  const greeting = document.getElementById('dashboardGreeting');
  const subtitle = document.getElementById('dashboardSubtitle');
  const actions = document.getElementById('dashboardQuickActions');

  if (user.role === 'student') {
    greeting.textContent = `Welcome, ${user.name}`;
    subtitle.textContent = `Student Examination Portal • ${user.department} (${user.regNo || '23CS101'})`;
    actions.innerHTML = `
      <a href="hall-tickets.html" class="btn btn-secondary"><i class="fa-solid fa-id-card"></i> My Hall Ticket</a>
      <a href="online-exam.html" class="btn btn-primary"><i class="fa-solid fa-laptop-code"></i> Take Online Exam</a>
    `;
  } else {
    greeting.textContent = `${user.role === 'admin' ? 'Administrator' : 'Faculty'} Dashboard`;
    subtitle.textContent = `Welcome back, ${user.name} • Live Examination & Results Analytics`;
    actions.innerHTML = `
      <a href="examinations.html" class="btn btn-secondary"><i class="fa-solid fa-plus"></i> Schedule Exam</a>
      <a href="results.html" class="btn btn-primary"><i class="fa-solid fa-square-poll-vertical"></i> Process Results</a>
    `;
  }

  // Compute 6 Statistics dynamically
  const totalStudents = students.length;
  const totalExams = exams.length;
  const upcomingExams = exams.filter((e) => e.status === 'Scheduled' || e.status === 'In Progress').length;
  const completedExams = exams.filter((e) => e.status === 'Completed').length;
  const publishedResults = results.filter((r) => r.published);
  const passedCount = publishedResults.filter((r) => r.status !== 'Failed').length;
  const avgPassPct = publishedResults.length
    ? Math.round((passedCount / publishedResults.length) * 1000) / 10
    : 0;

  const statsData = [
    { label: 'Total Students', value: totalStudents, sub: 'Enrolled candidates', icon: 'fa-user-graduate', color: 'navy' },
    { label: 'Total Examinations', value: totalExams, sub: 'Across all semesters', icon: 'fa-file-lines', color: 'red' },
    { label: 'Upcoming Exams', value: upcomingExams, sub: 'Scheduled & active', icon: 'fa-calendar-check', color: 'orange' },
    { label: 'Completed Exams', value: completedExams, sub: 'Concluded sessions', icon: 'fa-circle-check', color: 'green' },
    { label: 'Results Published', value: publishedResults.length, sub: 'Verified records', icon: 'fa-award', color: 'blue' },
    { label: 'Avg Pass Rate', value: `${avgPassPct}%`, sub: `${passedCount}/${publishedResults.length} passed`, icon: 'fa-chart-line', color: 'green' },
  ];

  document.getElementById('dashboardStats').innerHTML = statsData
    .map(
      (s) => `
    <div class="stat-card">
      <div class="stat-top">
        <span class="stat-label">${s.label}</span>
        <div class="stat-icon ${s.color}"><i class="fa-solid ${s.icon}"></i></div>
      </div>
      <div class="stat-value">${s.value}</div>
      <div class="stat-sub">${s.sub}</div>
    </div>
  `
    )
    .join('');

  // Upcoming Exams Table
  const upcomingList = exams.filter((e) => e.status === 'Scheduled' || e.status === 'In Progress').slice(0, 5);
  document.getElementById('upcomingExamsBody').innerHTML = upcomingList.length
    ? upcomingList
        .map(
          (e) => `
      <tr>
        <td><strong>${e.subjectCode}</strong><br/><span class="text-muted" style="font-size:12px;">${e.subjectName}</span></td>
        <td>${e.examType}</td>
        <td>${e.date}<br/><span class="text-muted" style="font-size:12px;">${e.startTime} - ${e.endTime}</span></td>
        <td>${e.hall}</td>
        <td><span class="badge ${statusBadgeClass(e.status)}">${e.status}</span></td>
      </tr>
    `
        )
        .join('')
    : '<tr><td colspan="5" class="text-muted" style="text-align:center;">No upcoming examinations scheduled.</td></tr>';

  // Top Performing Students
  const topStudents = [...publishedResults].sort((a, b) => b.percentage - a.percentage).slice(0, 4);
  document.getElementById('topStudentsList').innerHTML = topStudents.length
    ? topStudents
        .map(
          (r, idx) => `
      <div style="display:flex; align-items:center; justify-content:space-between; padding:10px 12px; border:1px solid var(--border); border-radius:8px;">
        <div style="display:flex; align-items:center; gap:10px;">
          <span class="badge ${idx === 0 ? 'badge-danger' : 'badge-info'}">#${idx + 1}</span>
          <div>
            <div class="fw-600">${r.studentName}</div>
            <div class="text-muted" style="font-size:12px;">${r.studentId} • ${r.subjectName}</div>
          </div>
        </div>
        <div style="text-align:right;">
          <div class="fw-700 text-success">${r.percentage}%</div>
          <span class="badge badge-success">${r.grade}</span>
        </div>
      </div>
    `
        )
        .join('')
    : '<div class="text-muted">No published results yet.</div>';

  // Recent Results Table
  document.getElementById('recentResultsBody').innerHTML = publishedResults.slice(0, 5).length
    ? publishedResults
        .slice(0, 5)
        .map(
          (r) => `
      <tr>
        <td><strong>${r.studentName}</strong><br/><span class="text-muted" style="font-size:12px;">${r.studentId}</span></td>
        <td>${r.subjectCode} - ${r.subjectName}</td>
        <td>${r.marksObtained}/${r.totalMarks} (${r.percentage}%)</td>
        <td><strong>${r.grade}</strong></td>
        <td><span class="badge ${statusBadgeClass(r.status)}">${r.status}</span></td>
      </tr>
    `
        )
        .join('')
    : '<tr><td colspan="5" class="text-muted" style="text-align:center;">No recent results.</td></tr>';

  // Recent Activities
  document.getElementById('recentActivitiesList').innerHTML = activities
    .slice(0, 5)
    .map(
      (a) => `
    <div style="display:flex; gap:10px; align-items:flex-start; padding-bottom:10px; border-bottom:1px solid var(--border);">
      <span class="badge ${statusBadgeClass(a.type === 'success' ? 'Completed' : a.type === 'warning' ? 'In Progress' : 'Scheduled')}" style="margin-top:2px;">
        <i class="fa-solid fa-circle" style="font-size:7px;"></i>
      </span>
      <div>
        <div style="font-size:13px;">${a.text}</div>
        <div class="text-muted" style="font-size:11.5px;">${a.time}</div>
      </div>
    </div>
  `
    )
    .join('');

  // Render Charts
  renderCharts(exams, publishedResults);
}

function renderCharts(exams, results) {
  // 1. Exam Statistics by Status
  const statusLabels = ['Scheduled', 'In Progress', 'Completed', 'Results Pending', 'Cancelled'];
  const statusCounts = statusLabels.map((st) => exams.filter((e) => e.status === st).length);

  new Chart(document.getElementById('examStatsChart'), {
    type: 'bar',
    data: {
      labels: statusLabels,
      datasets: [
        {
          label: 'Examinations',
          data: statusCounts,
          backgroundColor: ['#2563EB', '#F97316', '#16A34A', '#F59E0B', '#DC2626'],
          borderRadius: 6,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } },
    },
  });

  // 2. Student Performance Trend (Top 6 results)
  const perfSlice = results.slice(0, 6);
  new Chart(document.getElementById('studentPerfChart'), {
    type: 'line',
    data: {
      labels: perfSlice.map((r) => r.studentName.split(' ')[0]),
      datasets: [
        {
          label: 'Percentage (%)',
          data: perfSlice.map((r) => r.percentage),
          borderColor: '#DC2626',
          backgroundColor: 'rgba(220, 38, 38, 0.12)',
          fill: true,
          tension: 0.35,
          pointRadius: 4,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: { y: { beginAtZero: true, max: 100 } },
    },
  });

  // 3. Subject-wise Average Score
  const subjMap = {};
  results.forEach((r) => {
    if (!subjMap[r.subjectCode]) subjMap[r.subjectCode] = [];
    subjMap[r.subjectCode].push(r.percentage);
  });
  const subjLabels = Object.keys(subjMap);
  const subjAvgs = subjLabels.map((code) => {
    const arr = subjMap[code];
    return Math.round((arr.reduce((a, b) => a + b, 0) / arr.length) * 10) / 10;
  });

  new Chart(document.getElementById('subjectPerfChart'), {
    type: 'bar',
    data: {
      labels: subjLabels,
      datasets: [
        {
          label: 'Average %',
          data: subjAvgs,
          backgroundColor: '#1A1A2E',
          borderRadius: 6,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: { y: { beginAtZero: true, max: 100 } },
    },
  });

  // 4. Pass vs Fail Distribution
  const passCount = results.filter((r) => r.status !== 'Failed').length;
  const failCount = results.filter((r) => r.status === 'Failed').length;

  new Chart(document.getElementById('passFailChart'), {
    type: 'doughnut',
    data: {
      labels: ['Passed / Merit / Distinction', 'Failed'],
      datasets: [
        {
          data: [passCount, failCount],
          backgroundColor: ['#16A34A', '#DC2626'],
          borderWidth: 0,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '64%',
    },
  });
}
