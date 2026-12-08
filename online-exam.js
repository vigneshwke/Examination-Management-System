// =========================================================
// ExamPro – Simulated Online Examination Engine (20 MCQs)
// =========================================================

import {
  requireAuth,
  renderAppShell,
  getData,
  setData,
  STORAGE_KEYS,
  calculateGradeAndStatus,
  showToast,
  logActivity,
} from './app.js';

const QUESTIONS = [
  { id: 1, topic: 'Programming', q: 'What is the time complexity of binary search on a sorted array of n elements?', opts: ['O(n)', 'O(log n)', 'O(n log n)', 'O(1)'], ans: 1 },
  { id: 2, topic: 'Programming', q: 'Which data structure follows the LIFO (Last In First Out) principle?', opts: ['Queue', 'Stack', 'Linked List', 'Binary Tree'], ans: 1 },
  { id: 3, topic: 'Programming', q: 'In Java, which keyword prevents a method from being overridden in subclasses?', opts: ['static', 'abstract', 'final', 'private'], ans: 2 },
  { id: 4, topic: 'Programming', q: 'Which sorting algorithm has the best average-case time complexity among the following?', opts: ['Bubble Sort', 'Insertion Sort', 'Merge Sort', 'Selection Sort'], ans: 2 },
  { id: 5, topic: 'Programming', q: 'What does a hash table use to map keys to array indices?', opts: ['Binary Tree', 'Hash Function', 'Recursion', 'Pointer Arithmetic'], ans: 1 },
  { id: 6, topic: 'DBMS', q: 'Which SQL clause is used to filter grouped records after aggregation?', opts: ['WHERE', 'GROUP BY', 'HAVING', 'ORDER BY'], ans: 2 },
  { id: 7, topic: 'DBMS', q: 'In relational databases, 3NF (Third Normal Form) eliminates:', opts: ['Partial dependencies', 'Transitive dependencies', 'Repeating groups', 'Foreign keys'], ans: 1 },
  { id: 8, topic: 'DBMS', q: 'Which ACID property ensures that a transaction is treated as a single indivisible unit?', opts: ['Consistency', 'Isolation', 'Atomicity', 'Durability'], ans: 2 },
  { id: 9, topic: 'DBMS', q: 'Which SQL command removes all rows from a table without logging individual row deletions?', opts: ['DELETE', 'DROP', 'TRUNCATE', 'REMOVE'], ans: 2 },
  { id: 10, topic: 'DBMS', q: 'A primary key combined with another attribute to uniquely identify rows is called a:', opts: ['Foreign Key', 'Composite Key', 'Candidate Key', 'Super Key'], ans: 1 },
  { id: 11, topic: 'Operating Systems', q: 'Which CPU scheduling algorithm can lead to starvation of low-priority processes?', opts: ['Round Robin', 'FCFS', 'Priority Scheduling', 'FIFO'], ans: 2 },
  { id: 12, topic: 'Operating Systems', q: 'Which of the following is NOT one of Coffman’s four deadlock conditions?', opts: ['Mutual Exclusion', 'Hold and Wait', 'Preemption', 'Circular Wait'], ans: 2 },
  { id: 13, topic: 'Operating Systems', q: 'Thrashing in virtual memory systems occurs when:', opts: ['CPU utilization is 100%', 'Excessive paging reduces useful CPU work', 'Disk cache is full', 'Interrupts are disabled'], ans: 1 },
  { id: 14, topic: 'Operating Systems', q: 'Which synchronization primitive uses wait() and signal() operations?', opts: ['Semaphore', 'Page Table', 'Spooler', 'Dispatcher'], ans: 0 },
  { id: 15, topic: 'Operating Systems', q: 'What is the main advantage of paging over contiguous memory allocation?', opts: ['Eliminates internal fragmentation', 'Eliminates external fragmentation', 'Faster disk I/O', 'Requires no MMU'], ans: 1 },
  { id: 16, topic: 'Web Development', q: 'Which HTTP status code indicates a resource was successfully created?', opts: ['200 OK', '201 Created', '204 No Content', '301 Moved Permanently'], ans: 1 },
  { id: 17, topic: 'Web Development', q: 'In CSS, which property controls the stacking order of positioned elements?', opts: ['display', 'overflow', 'z-index', 'flex-order'], ans: 2 },
  { id: 18, topic: 'Web Development', q: 'Which JavaScript method converts a JSON string into a JavaScript object?', opts: ['JSON.stringify()', 'JSON.parse()', 'JSON.decode()', 'Object.fromJSON()'], ans: 1 },
  { id: 19, topic: 'Web Development', q: 'Which HTML5 element is semantically intended for self-contained content like a blog post?', opts: ['<div>', '<section>', '<article>', '<aside>'], ans: 2 },
  { id: 20, topic: 'Web Development', q: 'In JavaScript, what does `event.preventDefault()` do?', opts: ['Stops event bubbling', 'Cancels the default browser action', 'Removes the event listener', 'Reloads the page'], ans: 1 },
];

const session = requireAuth(['admin', 'faculty', 'student']);
let state = {
  regNo: '23CS101',
  examId: '',
  currentIdx: 0,
  answers: {},
  visited: new Set([0]),
  review: new Set(),
  secondsLeft: 15 * 60,
  timerId: null,
  submitted: false,
};

if (session) {
  renderAppShell('online-exam');
  initOnlineExam();
}

function initOnlineExam() {
  const exams = getData(STORAGE_KEYS.EXAMS);
  const sel = document.getElementById('oeExamSelect');
  sel.innerHTML = exams
    .map((e) => `<option value="${e.id}">${e.subjectCode} - ${e.subjectName} (${e.examType})</option>`)
    .join('');

  if (session.role === 'student' && session.regNo) {
    document.getElementById('oeRegNo').value = session.regNo;
  }

  document.getElementById('examStartForm').addEventListener('submit', (e) => {
    e.preventDefault();
    state.regNo = document.getElementById('oeRegNo').value.trim().toUpperCase();
    state.examId = sel.value;
    state.currentIdx = 0;
    state.answers = JSON.parse(localStorage.getItem(`exampro_oe_${state.regNo}_${state.examId}`) || '{}');
    state.visited = new Set([0]);
    state.review = new Set();
    state.secondsLeft = 15 * 60;
    state.submitted = false;

    const ex = exams.find((x) => x.id === state.examId);
    document.getElementById('oeActiveTitle').textContent = `${ex.subjectCode} – ${ex.subjectName}`;
    document.getElementById('oeActiveMeta').textContent = `Candidate: ${state.regNo} • ${ex.name}`;

    document.getElementById('examLobbySection').style.display = 'none';
    document.getElementById('examActiveSection').style.display = 'block';
    renderQuestion();
    startTimer();
  });

  document.getElementById('oePrevBtn').addEventListener('click', () => goToQuestion(state.currentIdx - 1));
  document.getElementById('oeNextBtn').addEventListener('click', () => goToQuestion(state.currentIdx + 1));
  document.getElementById('oeClearBtn').addEventListener('click', () => {
    delete state.answers[state.currentIdx];
    autoSave();
    renderQuestion();
  });
  document.getElementById('oeReviewBtn').addEventListener('click', () => {
    if (state.review.has(state.currentIdx)) state.review.delete(state.currentIdx);
    else state.review.add(state.currentIdx);
    renderQuestion();
  });

  document.getElementById('oeManualSubmitBtn').addEventListener('click', openConfirmModal);
  document.getElementById('closeOeConfirm').addEventListener('click', closeConfirmModal);
  document.getElementById('cancelOeConfirm').addEventListener('click', closeConfirmModal);
  document.getElementById('confirmOeSubmit').addEventListener('click', () => {
    closeConfirmModal();
    submitExam(false);
  });
}

function autoSave() {
  localStorage.setItem(`exampro_oe_${state.regNo}_${state.examId}`, JSON.stringify(state.answers));
}

function startTimer() {
  clearInterval(state.timerId);
  updateTimerUI();
  state.timerId = setInterval(() => {
    state.secondsLeft -= 1;
    updateTimerUI();
    if (state.secondsLeft <= 0) {
      clearInterval(state.timerId);
      submitExam(true);
    }
  }, 1000);
}

function updateTimerUI() {
  const m = String(Math.floor(state.secondsLeft / 60)).padStart(2, '0');
  const s = String(state.secondsLeft % 60).padStart(2, '0');
  document.getElementById('oeTimerText').textContent = `${m}:${s}`;
  const pill = document.getElementById('oeTimerPill');
  if (state.secondsLeft <= 120) pill.classList.add('urgent');
  else pill.classList.remove('urgent');
}

function goToQuestion(idx) {
  if (idx < 0 || idx >= QUESTIONS.length) return;
  state.currentIdx = idx;
  state.visited.add(idx);
  renderQuestion();
}

function renderQuestion() {
  const q = QUESTIONS[state.currentIdx];
  document.getElementById('oeQuestionCounter').textContent = `Question ${state.currentIdx + 1} of ${QUESTIONS.length}`;
  document.getElementById('oeQuestionTopic').textContent = q.topic;
  document.getElementById('oeQuestionText').textContent = q.q;
  document.getElementById('oePrevBtn').disabled = state.currentIdx === 0;
  document.getElementById('oeNextBtn').textContent = state.currentIdx === QUESTIONS.length - 1 ? 'Last Question' : 'Save & Next';

  const letters = ['A', 'B', 'C', 'D'];
  const container = document.getElementById('oeOptionsContainer');
  container.innerHTML = q.opts
    .map(
      (opt, i) => `
    <div class="question-option ${state.answers[state.currentIdx] === i ? 'selected' : ''}" data-opt="${i}">
      <span class="option-letter">${letters[i]}</span>
      <span>${opt}</span>
    </div>
  `
    )
    .join('');

  container.querySelectorAll('[data-opt]').forEach((el) => {
    el.addEventListener('click', () => {
      state.answers[state.currentIdx] = Number(el.getAttribute('data-opt'));
      autoSave();
      renderQuestion();
    });
  });

  renderPalette();
}

function renderPalette() {
  const grid = document.getElementById('oePaletteGrid');
  grid.innerHTML = QUESTIONS.map((_, idx) => {
    const isAns = state.answers[idx] !== undefined;
    const isRev = state.review.has(idx);
    const isVis = state.visited.has(idx);
    let cls = '';
    if (isAns && isRev) cls = 'answered-review';
    else if (isRev) cls = 'review';
    else if (isAns) cls = 'answered';
    else if (isVis) cls = 'not-answered';
    if (idx === state.currentIdx) cls += ' current';
    return `<button type="button" class="palette-btn ${cls}" data-qidx="${idx}">${idx + 1}</button>`;
  }).join('');

  grid.querySelectorAll('[data-qidx]').forEach((b) => {
    b.addEventListener('click', () => goToQuestion(Number(b.getAttribute('data-qidx'))));
  });
}

function openConfirmModal() {
  const answeredCount = Object.keys(state.answers).length;
  document.getElementById('oeConfirmBody').innerHTML = `
    <p>You have answered <strong>${answeredCount}</strong> out of <strong>${QUESTIONS.length}</strong> questions.</p>
    <p class="text-muted mt-2">Are you sure you want to submit your examination? This action cannot be undone.</p>
  `;
  document.getElementById('oeConfirmModal').classList.add('open');
}

function closeConfirmModal() {
  document.getElementById('oeConfirmModal').classList.remove('open');
}

function submitExam(auto = false) {
  if (state.submitted) return;
  state.submitted = true;
  clearInterval(state.timerId);

  let correct = 0;
  let incorrect = 0;
  QUESTIONS.forEach((q, idx) => {
    if (state.answers[idx] !== undefined) {
      if (state.answers[idx] === q.ans) correct++;
      else incorrect++;
    }
  });

  const totalMarks = QUESTIONS.length * 5;
  const marksObtained = correct * 5;
  const { percentage, grade, status } = calculateGradeAndStatus(marksObtained, totalMarks, 40);

  // Save to Answer Sheets & Results
  const exams = getData(STORAGE_KEYS.EXAMS);
  const students = getData(STORAGE_KEYS.STUDENTS);
  const exam = exams.find((e) => e.id === state.examId) || exams[0];
  const student = students.find((s) => s.id === state.regNo);
  const studentName = student ? student.name : session.name;

  const sheets = getData(STORAGE_KEYS.ANSWER_SHEETS);
  sheets.unshift({
    id: `ANS-${Date.now().toString().slice(-4)}`,
    studentId: state.regNo,
    studentName,
    examId: exam.id,
    examName: exam.name,
    subjectCode: exam.subjectCode,
    subjectName: exam.subjectName,
    submissionDate: new Date().toISOString().slice(0, 10),
    objectiveMarks: marksObtained,
    descriptiveMarks: 0,
    marksObtained,
    totalMarks,
    status: 'Evaluated',
    responses: [],
  });
  setData(STORAGE_KEYS.ANSWER_SHEETS, sheets);

  const results = getData(STORAGE_KEYS.RESULTS);
  results.unshift({
    id: `RES-${Date.now().toString().slice(-4)}`,
    studentId: state.regNo,
    studentName,
    examId: exam.id,
    examName: exam.name,
    subjectCode: exam.subjectCode,
    subjectName: exam.subjectName,
    department: student?.department || exam.department,
    semester: student?.semester || exam.semester,
    internalMarks: Math.round(marksObtained * 0.25),
    externalMarks: Math.round(marksObtained * 0.75),
    totalMarks,
    marksObtained,
    passingMarks: 40,
    percentage,
    grade,
    status,
    published: true,
  });
  setData(STORAGE_KEYS.RESULTS, results);
  localStorage.removeItem(`exampro_oe_${state.regNo}_${state.examId}`);
  logActivity(`${studentName} completed online exam ${exam.subjectCode} (${percentage}%)`, 'success');

  document.getElementById('examActiveSection').style.display = 'none';
  document.getElementById('examResultSection').style.display = 'block';
  document.getElementById('oeResultBody').innerHTML = `
    <div style="text-align:center; padding:12px 0 22px;">
      <div style="font-size:44px; font-weight:800; color:${status === 'Failed' ? 'var(--danger)' : 'var(--success)'};">${percentage}%</div>
      <h2 style="margin:6px 0;">${status === 'Failed' ? 'Needs Improvement (Failed)' : `Congratulations! (${status})`}</h2>
      <p class="text-muted">${auto ? 'Time expired — submitted automatically.' : 'Submitted manually by candidate.'}</p>
    </div>
    <div class="stats-grid stats-grid-4" style="margin-bottom:20px;">
      <div class="stat-card"><span class="stat-label">Total Marks</span><div class="stat-value">${marksObtained}/${totalMarks}</div></div>
      <div class="stat-card"><span class="stat-label">Correct</span><div class="stat-value text-success">${correct}</div></div>
      <div class="stat-card"><span class="stat-label">Incorrect</span><div class="stat-value text-danger">${incorrect}</div></div>
      <div class="stat-card"><span class="stat-label">Grade</span><div class="stat-value">${grade}</div></div>
    </div>
    <div style="display:flex; gap:10px; justify-content:center;">
      <a href="results.html" class="btn btn-secondary">View Results</a>
      <a href="marksheet.html" class="btn btn-primary">View Marksheet</a>
    </div>
  `;
  showToast(auto ? 'Time expired! Exam auto-submitted.' : 'Examination submitted successfully!', 'success');
}
