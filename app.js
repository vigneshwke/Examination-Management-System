// =========================================================
// ExamPro – Core Application State, Seed Data & Shared UI
// =========================================================

export const STORAGE_KEYS = {
  USERS: 'exampro_users',
  SESSION: 'exampro_session',
  STUDENTS: 'exampro_students',
  SUBJECTS: 'exampro_subjects',
  EXAMS: 'exampro_exams',
  ANSWER_SHEETS: 'exampro_answer_sheets',
  RESULTS: 'exampro_results',
  ACTIVITIES: 'exampro_activities',
  NOTIFICATIONS: 'exampro_notifications',
  THEME: 'exampro_theme',
  PASS_THRESHOLD: 'exampro_pass_threshold',
};

export const INSTITUTION = {
  name: 'Data Alcott Institute of Technology',
  shortName: 'ExamPro',
  subtitle: 'Smart Examination & Results Management System',
  company: 'Data Alcott Systems',
  taskId: 'WD-COL-003',
  address: '142 Anna Salai, Guindy, Chennai, Tamil Nadu - 600032',
};

// SVG Avatar generator for realistic student portraits without broken external links
export function makeAvatar(initials, bg = '#DC2626') {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="140" viewBox="0 0 120 140">
    <rect width="120" height="140" fill="#F1F5F9"/>
    <circle cx="60" cy="48" r="26" fill="${bg}"/>
    <path d="M20 132c0-24 18-40 40-40s40 16 40 40" fill="${bg}" opacity="0.85"/>
    <text x="60" y="56" text-anchor="middle" fill="#FFFFFF" font-family="Inter, sans-serif" font-size="22" font-weight="700">${initials}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

// ---------- Default Seed Data ----------
const DEFAULT_USERS = [
  {
    id: 'USR-ADMIN-1',
    name: 'Dr. S. Raghavan',
    email: 'admin@exampro.edu',
    password: 'Password@123',
    role: 'admin',
    department: 'Examination Cell',
    phone: '+91 98401 11223',
  },
  {
    id: 'USR-FAC-1',
    name: 'Prof. K. Malathi',
    email: 'faculty@exampro.edu',
    password: 'Password@123',
    role: 'faculty',
    department: 'Computer Science',
    phone: '+91 98402 44556',
  },
  {
    id: 'USR-STU-1',
    name: 'Karthik Subramanian',
    email: 'student@exampro.edu',
    password: 'Password@123',
    role: 'student',
    department: 'Computer Science',
    regNo: '23CS101',
    phone: '+91 94431 77889',
  },
];

const DEFAULT_SUBJECTS = [
  {
    code: 'CS301',
    name: 'Data Structures',
    department: 'Computer Science',
    semester: '3',
    credits: 4,
    faculty: 'Dr. R. Senthil Kumar',
    totalMarks: 100,
    internalMarks: 25,
    externalMarks: 75,
    passingMarks: 40,
    syllabus: 'Arrays, Linked Lists, Stacks, Queues, Trees, AVL, Graphs, Hashing, Sorting & Searching Algorithms.',
    pattern: 'Part A: 10x2=20, Part B: 5x11=55 (External 75 + Internal 25)',
  },
  {
    code: 'CS302',
    name: 'Database Management Systems',
    department: 'Computer Science',
    semester: '4',
    credits: 4,
    faculty: 'Prof. K. Malathi',
    totalMarks: 100,
    internalMarks: 25,
    externalMarks: 75,
    passingMarks: 40,
    syllabus: 'ER Model, Relational Algebra, SQL, Normalization (1NF–BCNF), Transactions, Concurrency Control & Indexing.',
    pattern: 'Part A: 10x2=20, Part B: 5x11=55 (External 75 + Internal 25)',
  },
  {
    code: 'CS303',
    name: 'Operating Systems',
    department: 'Computer Science',
    semester: '4',
    credits: 4,
    faculty: 'Dr. S. Baskaran',
    totalMarks: 100,
    internalMarks: 25,
    externalMarks: 75,
    passingMarks: 40,
    syllabus: 'Process Scheduling, Deadlocks, Semaphores, Memory Management, Paging, Virtual Memory & File Systems.',
    pattern: 'Part A: 10x2=20, Part B: 5x11=55 (External 75 + Internal 25)',
  },
  {
    code: 'CS304',
    name: 'Computer Networks',
    department: 'Computer Science',
    semester: '5',
    credits: 3,
    faculty: 'Prof. V. Deepa',
    totalMarks: 100,
    internalMarks: 25,
    externalMarks: 75,
    passingMarks: 40,
    syllabus: 'OSI & TCP/IP Models, Data Link Layer, IP Addressing, Routing Protocols, TCP/UDP, DNS & HTTP.',
    pattern: 'Part A: 10x2=20, Part B: 5x11=55 (External 75 + Internal 25)',
  },
  {
    code: 'IT305',
    name: 'Web Technology',
    department: 'Information Technology',
    semester: '5',
    credits: 3,
    faculty: 'Prof. M. Arunachalam',
    totalMarks: 100,
    internalMarks: 25,
    externalMarks: 75,
    passingMarks: 40,
    syllabus: 'HTML5, CSS3, Responsive Design, Modern JavaScript (ES6+), DOM, REST APIs, Node.js & Web Security.',
    pattern: 'Part A: 10x2=20, Part B: 5x11=55 (External 75 + Internal 25)',
  },
  {
    code: 'CS306',
    name: 'Java Programming',
    department: 'Computer Science',
    semester: '3',
    credits: 4,
    faculty: 'Dr. N. Kavitha',
    totalMarks: 100,
    internalMarks: 25,
    externalMarks: 75,
    passingMarks: 40,
    syllabus: 'OOP Principles, Inheritance, Interfaces, Exception Handling, Multithreading, Collections Framework & JDBC.',
    pattern: 'Part A: 10x2=20, Part B: 5x11=55 (External 75 + Internal 25)',
  },
  {
    code: 'AI401',
    name: 'Artificial Intelligence',
    department: 'AI & Data Science',
    semester: '6',
    credits: 4,
    faculty: 'Dr. P. Balasubramanian',
    totalMarks: 100,
    internalMarks: 25,
    externalMarks: 75,
    passingMarks: 40,
    syllabus: 'Search Strategies, A*, Game Playing, Propositional & Predicate Logic, Bayesian Networks & Machine Learning Basics.',
    pattern: 'Part A: 10x2=20, Part B: 5x11=55 (External 75 + Internal 25)',
  },
  {
    code: 'SE307',
    name: 'Software Engineering',
    department: 'Information Technology',
    semester: '6',
    credits: 3,
    faculty: 'Prof. R. Jayalakshmi',
    totalMarks: 100,
    internalMarks: 25,
    externalMarks: 75,
    passingMarks: 40,
    syllabus: 'SDLC Models, Agile & Scrum, Requirements Engineering, UML Design, Software Testing & Quality Assurance.',
    pattern: 'Part A: 10x2=20, Part B: 5x11=55 (External 75 + Internal 25)',
  },
];

const DEFAULT_STUDENTS = [
  { id: '23CS101', name: 'Karthik Subramanian', email: 'karthik.s@exampro.edu', phone: '+91 94431 77889', department: 'Computer Science', semester: '4', section: 'A', dob: '2005-04-12', academicYear: '2025-2026', photo: makeAvatar('KS', '#DC2626') },
  { id: '23CS102', name: 'Divya Krishnan', email: 'divya.k@exampro.edu', phone: '+91 98405 22311', department: 'Computer Science', semester: '4', section: 'A', dob: '2005-07-19', academicYear: '2025-2026', photo: makeAvatar('DK', '#1A1A2E') },
  { id: '23CS103', name: 'Aravindhan Natarajan', email: 'aravindhan.n@exampro.edu', phone: '+91 97890 66541', department: 'Computer Science', semester: '4', section: 'B', dob: '2005-01-25', academicYear: '2025-2026', photo: makeAvatar('AN', '#2563EB') },
  { id: '23CS104', name: 'Meenakshi Sundaram', email: 'meenakshi.s@exampro.edu', phone: '+91 99401 33421', department: 'Computer Science', semester: '5', section: 'A', dob: '2004-11-08', academicYear: '2025-2026', photo: makeAvatar('MS', '#16A34A') },
  { id: '23IT201', name: 'Pranav Venkatesh', email: 'pranav.v@exampro.edu', phone: '+91 94442 88910', department: 'Information Technology', semester: '5', section: 'A', dob: '2004-09-14', academicYear: '2025-2026', photo: makeAvatar('PV', '#F97316') },
  { id: '23IT202', name: 'Nandhini Balasubramanian', email: 'nandhini.b@exampro.edu', phone: '+91 98412 55091', department: 'Information Technology', semester: '6', section: 'B', dob: '2004-03-30', academicYear: '2025-2026', photo: makeAvatar('NB', '#7C3AED') },
  { id: '23AI301', name: 'Vigneshwaran Rajendran', email: 'vigneshwaran.r@exampro.edu', phone: '+91 97908 11920', department: 'AI & Data Science', semester: '6', section: 'A', dob: '2004-06-22', academicYear: '2025-2026', photo: makeAvatar('VR', '#DC2626') },
  { id: '23AI302', name: 'Ananya Chandrasekar', email: 'ananya.c@exampro.edu', phone: '+91 98409 71234', department: 'AI & Data Science', semester: '6', section: 'A', dob: '2004-12-03', academicYear: '2025-2026', photo: makeAvatar('AC', '#0F766E') },
  { id: '23CS105', name: 'Harishankar Iyer', email: 'harishankar.i@exampro.edu', phone: '+91 94435 90123', department: 'Computer Science', semester: '3', section: 'A', dob: '2005-08-17', academicYear: '2025-2026', photo: makeAvatar('HI', '#1A1A2E') },
  { id: '23IT203', name: 'Pavithra Murugan', email: 'pavithra.m@exampro.edu', phone: '+91 98940 31876', department: 'Information Technology', semester: '5', section: 'B', dob: '2004-10-27', academicYear: '2025-2026', photo: makeAvatar('PM', '#B91C1C') },
];

const DEFAULT_EXAMS = [
  {
    id: 'EXM-2026-001',
    name: 'End Semester Examination – Dec 2026',
    subjectCode: 'CS301',
    subjectName: 'Data Structures',
    department: 'Computer Science',
    semester: '3',
    examType: 'Final Examination',
    date: '2026-12-14',
    startTime: '09:30',
    endTime: '12:30',
    duration: 180,
    totalMarks: 100,
    passingMarks: 40,
    hall: 'Main Auditorium - Hall A',
    status: 'Scheduled',
  },
  {
    id: 'EXM-2026-002',
    name: 'End Semester Examination – Dec 2026',
    subjectCode: 'CS302',
    subjectName: 'Database Management Systems',
    department: 'Computer Science',
    semester: '4',
    examType: 'Final Examination',
    date: '2026-12-16',
    startTime: '09:30',
    endTime: '12:30',
    duration: 180,
    totalMarks: 100,
    passingMarks: 40,
    hall: 'Block B - Room 204',
    status: 'Scheduled',
  },
  {
    id: 'EXM-2026-003',
    name: 'Mid-Term Assessment – Nov 2026',
    subjectCode: 'CS303',
    subjectName: 'Operating Systems',
    department: 'Computer Science',
    semester: '4',
    examType: 'Mid-Term Examination',
    date: '2026-11-22',
    startTime: '10:00',
    endTime: '11:30',
    duration: 90,
    totalMarks: 100,
    passingMarks: 40,
    hall: 'Block A - Room 102',
    status: 'Completed',
  },
  {
    id: 'EXM-2026-004',
    name: 'Online Technical Assessment',
    subjectCode: 'IT305',
    subjectName: 'Web Technology',
    department: 'Information Technology',
    semester: '5',
    examType: 'Online Examination',
    date: '2026-12-10',
    startTime: '14:00',
    endTime: '15:00',
    duration: 60,
    totalMarks: 100,
    passingMarks: 40,
    hall: 'CS Lab - 1',
    status: 'In Progress',
  },
  {
    id: 'EXM-2026-005',
    name: 'End Semester Examination – Nov 2026',
    subjectCode: 'AI401',
    subjectName: 'Artificial Intelligence',
    department: 'AI & Data Science',
    semester: '6',
    examType: 'Final Examination',
    date: '2026-11-28',
    startTime: '09:30',
    endTime: '12:30',
    duration: 180,
    totalMarks: 100,
    passingMarks: 40,
    hall: 'Main Auditorium - Hall A',
    status: 'Completed',
  },
  {
    id: 'EXM-2026-006',
    name: 'Practical Lab Evaluation',
    subjectCode: 'CS306',
    subjectName: 'Java Programming',
    department: 'Computer Science',
    semester: '3',
    examType: 'Practical Examination',
    date: '2026-12-04',
    startTime: '13:30',
    endTime: '16:30',
    duration: 180,
    totalMarks: 100,
    passingMarks: 40,
    hall: 'Java Lab - 2',
    status: 'Results Pending',
  },
];

const DEFAULT_ANSWER_SHEETS = [
  {
    id: 'ANS-5001',
    studentId: '23CS101',
    studentName: 'Karthik Subramanian',
    examId: 'EXM-2026-003',
    examName: 'Mid-Term Assessment – Nov 2026',
    subjectCode: 'CS303',
    subjectName: 'Operating Systems',
    submissionDate: '2026-11-22',
    objectiveMarks: 42,
    descriptiveMarks: 44,
    marksObtained: 86,
    totalMarks: 100,
    status: 'Evaluated',
    responses: [
      { question: 'Explain Banker’s Algorithm for deadlock avoidance.', studentAnswer: 'Banker’s algorithm checks safe state before resource allocation using Need = Max - Allocation.', correctAnswer: 'Checks safety sequence by simulating allocation and verifying Need <= Available.', maxMarks: 25, awardedMarks: 22 },
      { question: 'Differentiate between Paging and Segmentation.', studentAnswer: 'Paging divides memory into fixed-size frames/pages; Segmentation uses variable logical units.', correctAnswer: 'Paging uses fixed-size blocks eliminating external fragmentation; Segmentation uses variable logical segments.', maxMarks: 25, awardedMarks: 22 },
    ],
  },
  {
    id: 'ANS-5002',
    studentId: '23CS102',
    studentName: 'Divya Krishnan',
    examId: 'EXM-2026-003',
    examName: 'Mid-Term Assessment – Nov 2026',
    subjectCode: 'CS303',
    subjectName: 'Operating Systems',
    submissionDate: '2026-11-22',
    objectiveMarks: 46,
    descriptiveMarks: 46,
    marksObtained: 92,
    totalMarks: 100,
    status: 'Evaluated',
    responses: [
      { question: 'Explain Banker’s Algorithm for deadlock avoidance.', studentAnswer: 'Maintains Available, Max, Allocation, Need matrices to ensure system remains in safe state.', correctAnswer: 'Checks safety sequence by simulating allocation and verifying Need <= Available.', maxMarks: 25, awardedMarks: 24 },
      { question: 'Differentiate between Paging and Segmentation.', studentAnswer: 'Paging is hardware/OS driven fixed-size; Segmentation is programmer-visible variable-size.', correctAnswer: 'Paging uses fixed-size blocks eliminating external fragmentation; Segmentation uses variable logical segments.', maxMarks: 25, awardedMarks: 22 },
    ],
  },
  {
    id: 'ANS-5003',
    studentId: '23CS103',
    studentName: 'Aravindhan Natarajan',
    examId: 'EXM-2026-006',
    examName: 'Practical Lab Evaluation',
    subjectCode: 'CS306',
    subjectName: 'Java Programming',
    submissionDate: '2026-12-04',
    objectiveMarks: 28,
    descriptiveMarks: 0,
    marksObtained: 28,
    totalMarks: 100,
    status: 'Pending Evaluation',
    responses: [
      { question: 'Implement Thread Synchronization using synchronized block in Java.', studentAnswer: 'Used synchronized(this) inside Producer-Consumer buffer class with wait() and notifyAll().', correctAnswer: 'Proper mutex lock on shared monitor object with wait/notify loop.', maxMarks: 30, awardedMarks: 0 },
      { question: 'Write a JDBC program to fetch records using PreparedStatement.', studentAnswer: 'Connected via DriverManager.getConnection and executed parameterized SELECT query.', correctAnswer: 'Uses PreparedStatement, ResultSet, and proper resource closing.', maxMarks: 30, awardedMarks: 0 },
    ],
  },
  {
    id: 'ANS-5004',
    studentId: '23IT201',
    studentName: 'Pranav Venkatesh',
    examId: 'EXM-2026-004',
    examName: 'Online Technical Assessment',
    subjectCode: 'IT305',
    subjectName: 'Web Technology',
    submissionDate: '2026-12-07',
    objectiveMarks: 34,
    descriptiveMarks: 0,
    marksObtained: 34,
    totalMarks: 100,
    status: 'Pending Evaluation',
    responses: [
      { question: 'Explain Event Delegation in JavaScript with an example.', studentAnswer: 'Attaching a single event listener to a parent element to handle events bubbling up from children.', correctAnswer: 'Leverages event bubbling via event.target on parent container.', maxMarks: 25, awardedMarks: 0 },
      { question: 'Compare Flexbox and CSS Grid.', studentAnswer: 'Flexbox is 1D layout; CSS Grid is 2D row-and-column layout system.', correctAnswer: 'Flexbox handles 1D axis alignment; Grid handles 2D explicit tracks.', maxMarks: 25, awardedMarks: 0 },
    ],
  },
];

const DEFAULT_RESULTS = [
  { id: 'RES-9001', studentId: '23CS101', studentName: 'Karthik Subramanian', examId: 'EXM-2026-003', examName: 'Mid-Term Assessment – Nov 2026', subjectCode: 'CS303', subjectName: 'Operating Systems', department: 'Computer Science', semester: '4', internalMarks: 22, externalMarks: 64, totalMarks: 100, marksObtained: 86, passingMarks: 40, percentage: 86, grade: 'A+', status: 'Distinction', published: true },
  { id: 'RES-9002', studentId: '23CS102', studentName: 'Divya Krishnan', examId: 'EXM-2026-003', examName: 'Mid-Term Assessment – Nov 2026', subjectCode: 'CS303', subjectName: 'Operating Systems', department: 'Computer Science', semester: '4', internalMarks: 24, externalMarks: 68, totalMarks: 100, marksObtained: 92, passingMarks: 40, percentage: 92, grade: 'O', status: 'Merit', published: true },
  { id: 'RES-9003', studentId: '23CS103', studentName: 'Aravindhan Natarajan', examId: 'EXM-2026-003', examName: 'Mid-Term Assessment – Nov 2026', subjectCode: 'CS303', subjectName: 'Operating Systems', department: 'Computer Science', semester: '4', internalMarks: 18, externalMarks: 48, totalMarks: 100, marksObtained: 66, passingMarks: 40, percentage: 66, grade: 'B', status: 'Passed', published: true },
  { id: 'RES-9004', studentId: '23AI301', studentName: 'Vigneshwaran Rajendran', examId: 'EXM-2026-005', examName: 'End Semester Examination – Nov 2026', subjectCode: 'AI401', subjectName: 'Artificial Intelligence', department: 'AI & Data Science', semester: '6', internalMarks: 23, externalMarks: 65, totalMarks: 100, marksObtained: 88, passingMarks: 40, percentage: 88, grade: 'A+', status: 'Distinction', published: true },
  { id: 'RES-9005', studentId: '23AI302', studentName: 'Ananya Chandrasekar', examId: 'EXM-2026-005', examName: 'End Semester Examination – Nov 2026', subjectCode: 'AI401', subjectName: 'Artificial Intelligence', department: 'AI & Data Science', semester: '6', internalMarks: 24, externalMarks: 70, totalMarks: 100, marksObtained: 94, passingMarks: 40, percentage: 94, grade: 'O', status: 'Merit', published: true },
  { id: 'RES-9006', studentId: '23IT201', studentName: 'Pranav Venkatesh', examId: 'EXM-2026-005', examName: 'End Semester Examination – Nov 2026', subjectCode: 'IT305', subjectName: 'Web Technology', department: 'Information Technology', semester: '5', internalMarks: 20, externalMarks: 54, totalMarks: 100, marksObtained: 74, passingMarks: 40, percentage: 74, grade: 'A', status: 'Passed', published: true },
  { id: 'RES-9007', studentId: '23IT202', studentName: 'Nandhini Balasubramanian', examId: 'EXM-2026-005', examName: 'End Semester Examination – Nov 2026', subjectCode: 'SE307', subjectName: 'Software Engineering', department: 'Information Technology', semester: '6', internalMarks: 22, externalMarks: 59, totalMarks: 100, marksObtained: 81, passingMarks: 40, percentage: 81, grade: 'A+', status: 'Distinction', published: true },
  { id: 'RES-9008', studentId: '23CS104', studentName: 'Meenakshi Sundaram', examId: 'EXM-2026-003', examName: 'Mid-Term Assessment – Nov 2026', subjectCode: 'CS304', subjectName: 'Computer Networks', department: 'Computer Science', semester: '5', internalMarks: 12, externalMarks: 22, totalMarks: 100, marksObtained: 34, passingMarks: 40, percentage: 34, grade: 'F', status: 'Failed', published: true },
];

const DEFAULT_ACTIVITIES = [
  { id: 1, text: 'Published results for Mid-Term Assessment (CS303 - Operating Systems)', time: '2 hours ago', type: 'success' },
  { id: 2, text: 'Generated bulk hall tickets for End Semester Examination – Dec 2026', time: '5 hours ago', type: 'info' },
  { id: 3, text: 'Scheduled CS302 Database Management Systems in Block B - Room 204', time: 'Yesterday', type: 'warning' },
  { id: 4, text: 'Evaluated 2 answer sheets for Operating Systems', time: '2 days ago', type: 'success' },
];

const DEFAULT_NOTIFICATIONS = [
  { id: 'N-1', title: 'Exam Reminder', message: 'CS301 Data Structures starts on 14 Dec 2026 at 09:30 AM.', time: '10m ago', unread: true },
  { id: 'N-2', title: 'Pending Evaluation', message: '2 answer sheets are awaiting faculty evaluation.', time: '1h ago', unread: true },
  { id: 'N-3', title: 'Results Published', message: 'AI401 Artificial Intelligence results are now live.', time: '1d ago', unread: false },
];

// ---------- Storage Helpers ----------
export function initStore() {
  if (!localStorage.getItem(STORAGE_KEYS.USERS)) localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(DEFAULT_USERS));
  if (!localStorage.getItem(STORAGE_KEYS.STUDENTS)) localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(DEFAULT_STUDENTS));
  if (!localStorage.getItem(STORAGE_KEYS.SUBJECTS)) localStorage.setItem(STORAGE_KEYS.SUBJECTS, JSON.stringify(DEFAULT_SUBJECTS));
  if (!localStorage.getItem(STORAGE_KEYS.EXAMS)) localStorage.setItem(STORAGE_KEYS.EXAMS, JSON.stringify(DEFAULT_EXAMS));
  if (!localStorage.getItem(STORAGE_KEYS.ANSWER_SHEETS)) localStorage.setItem(STORAGE_KEYS.ANSWER_SHEETS, JSON.stringify(DEFAULT_ANSWER_SHEETS));
  if (!localStorage.getItem(STORAGE_KEYS.RESULTS)) localStorage.setItem(STORAGE_KEYS.RESULTS, JSON.stringify(DEFAULT_RESULTS));
  if (!localStorage.getItem(STORAGE_KEYS.ACTIVITIES)) localStorage.setItem(STORAGE_KEYS.ACTIVITIES, JSON.stringify(DEFAULT_ACTIVITIES));
  if (!localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS)) localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(DEFAULT_NOTIFICATIONS));
  if (!localStorage.getItem(STORAGE_KEYS.PASS_THRESHOLD)) localStorage.setItem(STORAGE_KEYS.PASS_THRESHOLD, '40');
}

export function getData(key) {
  initStore();
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
}

export function setData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function getSession() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.SESSION));
  } catch {
    return null;
  }
}

export function logActivity(text, type = 'info') {
  const list = getData(STORAGE_KEYS.ACTIVITIES);
  list.unshift({ id: Date.now(), text, time: 'Just now', type });
  setData(STORAGE_KEYS.ACTIVITIES, list.slice(0, 15));
}

export function pushNotification(title, message) {
  const list = getData(STORAGE_KEYS.NOTIFICATIONS);
  list.unshift({ id: `N-${Date.now()}`, title, message, time: 'Just now', unread: true });
  setData(STORAGE_KEYS.NOTIFICATIONS, list.slice(0, 20));
}

// ---------- Grade & Status Calculation ----------
export function calculateGradeAndStatus(marksObtained, totalMarks = 100, passingMarks = 40) {
  const pct = totalMarks > 0 ? Math.round((marksObtained / totalMarks) * 1000) / 10 : 0;
  let grade = 'F';
  if (pct >= 90) grade = 'O';
  else if (pct >= 80) grade = 'A+';
  else if (pct >= 70) grade = 'A';
  else if (pct >= 60) grade = 'B';
  else if (pct >= 50) grade = 'C';
  else if (pct >= 40) grade = 'D';

  let status = 'Failed';
  if (marksObtained >= passingMarks && pct >= 40) {
    if (pct >= 90) status = 'Merit';
    else if (pct >= 75) status = 'Distinction';
    else status = 'Passed';
  }
  return { percentage: pct, grade, status };
}

export function statusBadgeClass(status) {
  const s = (status || '').toLowerCase();
  if (['completed', 'passed', 'merit', 'distinction', 'evaluated', 'published'].includes(s)) return 'badge-success';
  if (['in progress', 'results pending', 'pending evaluation', 'pending'].includes(s)) return 'badge-warning';
  if (['cancelled', 'failed'].includes(s)) return 'badge-danger';
  if (['scheduled'].includes(s)) return 'badge-info';
  return 'badge-neutral';
}

// ---------- Toast Notifications ----------
export function showToast(message, type = 'info') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const icons = {
    success: 'fa-circle-check',
    warning: 'fa-triangle-exclamation',
    danger: 'fa-circle-xmark',
    info: 'fa-circle-info',
  };
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<i class="fa-solid ${icons[type] || icons.info}"></i><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(20px)';
    setTimeout(() => toast.remove(), 250);
  }, 3400);
}

// ---------- Theme Management ----------
export function applySavedTheme() {
  const theme = localStorage.getItem(STORAGE_KEYS.THEME) || 'light';
  document.documentElement.setAttribute('data-theme', theme);
  const icon = document.getElementById('themeToggleIcon');
  if (icon) {
    icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  }
}

export function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'light';
  const next = current === 'dark' ? 'light' : 'dark';
  localStorage.setItem(STORAGE_KEYS.THEME, next);
  applySavedTheme();
  showToast(`${next === 'dark' ? 'Dark' : 'Light'} mode enabled`, 'info');
}

// ---------- CSV Export ----------
export function exportToCSV(filename, headers, rows) {
  const escapeCell = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
  const csv = [headers.map(escapeCell).join(','), ...rows.map((r) => r.map(escapeCell).join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
  showToast(`Exported ${filename}`, 'success');
}

// ---------- Role-Based Navigation & Shell ----------
const NAV_ITEMS = [
  { section: 'Overview' },
  { id: 'dashboard', label: 'Dashboard', icon: 'fa-chart-pie', href: 'dashboard.html', roles: ['admin', 'faculty', 'student'] },
  { section: 'Academic & Exams' },
  { id: 'examinations', label: 'Examinations', icon: 'fa-calendar-days', href: 'examinations.html', roles: ['admin', 'faculty', 'student'] },
  { id: 'subjects', label: 'Subjects', icon: 'fa-book-open', href: 'subjects.html', roles: ['admin', 'faculty'] },
  { id: 'students', label: 'Students', icon: 'fa-user-graduate', href: 'students.html', roles: ['admin', 'faculty'] },
  { id: 'hall-tickets', label: 'Hall Tickets', icon: 'fa-id-card', href: 'hall-tickets.html', roles: ['admin', 'faculty', 'student'] },
  { section: 'Assessment & Results' },
  { id: 'online-exam', label: 'Online Exam', icon: 'fa-laptop-code', href: 'online-exam.html', roles: ['admin', 'faculty', 'student'] },
  { id: 'answer-sheets', label: 'Answer Sheets', icon: 'fa-file-signature', href: 'answer-sheets.html', roles: ['admin', 'faculty'] },
  { id: 'results', label: 'Result Processing', icon: 'fa-square-poll-vertical', href: 'results.html', roles: ['admin', 'faculty', 'student'] },
  { id: 'marksheet', label: 'Student Marksheet', icon: 'fa-award', href: 'marksheet.html', roles: ['admin', 'faculty', 'student'] },
  { id: 'reports', label: 'Reports & Analytics', icon: 'fa-chart-line', href: 'reports.html', roles: ['admin', 'faculty'] },
];

export function requireAuth(allowedRoles = ['admin', 'faculty', 'student']) {
  initStore();
  const session = getSession();
  if (!session) {
    window.location.href = '../login.html';
    return null;
  }
  if (!allowedRoles.includes(session.role)) {
    showToast('Access restricted for your role. Redirecting to Dashboard.', 'warning');
    setTimeout(() => { window.location.href = 'dashboard.html'; }, 800);
    return null;
  }
  return session;
}

export function renderAppShell(activePageId) {
  applySavedTheme();
  const session = getSession();
  if (!session) return null;

  const initials = session.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const navHtml = NAV_ITEMS.map((item) => {
    if (item.section) {
      return `<div class="nav-section-label">${item.section}</div>`;
    }
    if (!item.roles.includes(session.role)) return '';
    return `<a href="${item.href}" class="nav-link ${item.id === activePageId ? 'active' : ''}">
      <i class="fa-solid ${item.icon}"></i>
      <span>${item.label}</span>
    </a>`;
  }).join('');

  const sidebar = document.getElementById('appSidebar');
  if (sidebar) {
    sidebar.innerHTML = `
      <div class="sidebar-brand">
        <img src="../assets/images/logo.svg" alt="ExamPro Logo" />
        <div class="brand-text">
          <h2>ExamPro</h2>
          <span>Data Alcott Systems</span>
        </div>
      </div>
      <nav class="sidebar-nav">${navHtml}</nav>
      <div class="sidebar-footer">
        <div class="sidebar-user">
          <div class="user-avatar-circle">${initials}</div>
          <div class="sidebar-user-meta">
            <div class="name">${session.name}</div>
            <div class="role">${session.role}</div>
          </div>
        </div>
        <button class="btn-icon" id="logoutBtn" title="Logout" style="background: rgba(255,255,255,0.08); border-color: rgba(255,255,255,0.12); color: #fff;">
          <i class="fa-solid fa-right-from-bracket"></i>
        </button>
      </div>
    `;
  }

  const notifications = getData(STORAGE_KEYS.NOTIFICATIONS);
  const unreadCount = notifications.filter((n) => n.unread).length;

  const topbar = document.getElementById('appTopbar');
  if (topbar) {
    topbar.innerHTML = `
      <div class="topbar-left">
        <button class="btn-icon mobile-menu-btn" id="mobileMenuBtn" aria-label="Toggle Menu">
          <i class="fa-solid fa-bars"></i>
        </button>
        <div class="topbar-search">
          <i class="fa-solid fa-magnifying-glass"></i>
          <input type="text" id="globalSearchInput" placeholder="Search students, exams, subjects..." autocomplete="off" />
          <div class="global-search-results" id="globalSearchResults"></div>
        </div>
      </div>
      <div class="topbar-actions">
        <button class="btn-icon" id="themeToggleBtn" title="Toggle Dark Mode">
          <i id="themeToggleIcon" class="fa-solid fa-moon"></i>
        </button>
        <div class="notif-wrapper">
          <button class="btn-icon" id="notifToggleBtn" title="Notifications">
            <i class="fa-solid fa-bell"></i>
            ${unreadCount > 0 ? `<span class="notif-badge">${unreadCount}</span>` : ''}
          </button>
          <div class="notif-dropdown" id="notifDropdown">
            <div class="card-header" style="padding: 12px 16px;">
              <strong style="font-size: 13.5px;">Notifications</strong>
              <button class="btn btn-sm btn-secondary" id="markAllReadBtn">Mark all read</button>
            </div>
            <div style="max-height: 280px; overflow-y: auto;">
              ${notifications.length ? notifications.map((n) => `
                <div class="notif-item ${n.unread ? 'unread' : ''}">
                  <div class="fw-600">${n.title}</div>
                  <div class="text-muted" style="font-size: 12px; margin-top: 2px;">${n.message}</div>
                  <div class="text-muted" style="font-size: 11px; margin-top: 4px;">${n.time}</div>
                </div>
              `).join('') : '<div class="empty-state" style="padding: 20px;">No notifications</div>'}
            </div>
          </div>
        </div>
        <button class="btn btn-secondary btn-sm" id="profileSettingsBtn">
          <i class="fa-solid fa-user-gear"></i>
          <span class="hide-sm">Profile</span>
        </button>
      </div>
    `;
  }

  // Bind shell events
  applySavedTheme();
  document.getElementById('themeToggleBtn')?.addEventListener('click', toggleTheme);
  document.getElementById('logoutBtn')?.addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEYS.SESSION);
    window.location.href = '../login.html';
  });

  // Mobile sidebar toggle
  const backdrop = document.getElementById('sidebarBackdrop');
  document.getElementById('mobileMenuBtn')?.addEventListener('click', () => {
    sidebar?.classList.toggle('open');
    backdrop?.classList.toggle('open');
  });
  backdrop?.addEventListener('click', () => {
    sidebar?.classList.remove('open');
    backdrop?.classList.remove('open');
  });

  // Notification dropdown
  const notifBtn = document.getElementById('notifToggleBtn');
  const notifDrop = document.getElementById('notifDropdown');
  notifBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    notifDrop?.classList.toggle('open');
  });
  document.getElementById('markAllReadBtn')?.addEventListener('click', () => {
    const updated = getData(STORAGE_KEYS.NOTIFICATIONS).map((n) => ({ ...n, unread: false }));
    setData(STORAGE_KEYS.NOTIFICATIONS, updated);
    renderAppShell(activePageId);
    showToast('All notifications marked as read', 'success');
  });

  // Global search
  const searchInput = document.getElementById('globalSearchInput');
  const searchResults = document.getElementById('globalSearchResults');
  searchInput?.addEventListener('input', (e) => {
    const q = e.target.value.trim().toLowerCase();
    if (!q) {
      searchResults?.classList.remove('open');
      return;
    }
    const matches = [];
    getData(STORAGE_KEYS.STUDENTS).forEach((s) => {
      if (s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q)) {
        matches.push({ title: s.name, sub: `Student • ${s.id} (${s.department})`, href: 'students.html' });
      }
    });
    getData(STORAGE_KEYS.EXAMS).forEach((ex) => {
      if (ex.name.toLowerCase().includes(q) || ex.subjectName.toLowerCase().includes(q) || ex.id.toLowerCase().includes(q)) {
        matches.push({ title: `${ex.subjectCode} - ${ex.subjectName}`, sub: `Exam • ${ex.date} (${ex.status})`, href: 'examinations.html' });
      }
    });
    getData(STORAGE_KEYS.SUBJECTS).forEach((sub) => {
      if (sub.name.toLowerCase().includes(q) || sub.code.toLowerCase().includes(q)) {
        matches.push({ title: `${sub.code} - ${sub.name}`, sub: `Subject • ${sub.department}`, href: 'subjects.html' });
      }
    });

    if (searchResults) {
      searchResults.innerHTML = matches.length
        ? matches.slice(0, 8).map((m) => `
            <a href="${m.href}" class="search-result-item">
              <div>
                <div class="fw-600">${m.title}</div>
                <div class="text-muted" style="font-size: 11.5px;">${m.sub}</div>
              </div>
              <i class="fa-solid fa-arrow-right text-muted"></i>
            </a>
          `).join('')
        : '<div style="padding: 14px; text-align:center;" class="text-muted">No matching records found</div>';
      searchResults.classList.add('open');
    }
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.notif-wrapper')) notifDrop?.classList.remove('open');
    if (!e.target.closest('.topbar-search')) searchResults?.classList.remove('open');
  });

  // Profile modal
  document.getElementById('profileSettingsBtn')?.addEventListener('click', openProfileModal);

  // Hide loader
  const loader = document.getElementById('pageLoader');
  if (loader) {
    setTimeout(() => loader.classList.add('hidden'), 180);
  }

  return session;
}

function openProfileModal() {
  const session = getSession();
  if (!session) return;
  let modal = document.getElementById('profileModalBackdrop');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'profileModalBackdrop';
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal modal-sm">
        <div class="modal-header">
          <h3><i class="fa-solid fa-user-gear text-primary"></i> Profile Settings</h3>
          <button class="btn-icon" id="closeProfileModal"><i class="fa-solid fa-xmark"></i></button>
        </div>
        <form id="profileForm">
          <div class="modal-body" style="display:flex; flex-direction:column; gap:14px;">
            <div class="form-group">
              <label class="form-label">Full Name</label>
              <input type="text" class="form-control" id="profName" required />
            </div>
            <div class="form-group">
              <label class="form-label">Email</label>
              <input type="email" class="form-control" id="profEmail" disabled />
            </div>
            <div class="form-group">
              <label class="form-label">Role</label>
              <input type="text" class="form-control" id="profRole" disabled />
            </div>
            <div class="form-group">
              <label class="form-label">Department</label>
              <input type="text" class="form-control" id="profDept" />
            </div>
            <div class="form-group">
              <label class="form-label">Phone</label>
              <input type="text" class="form-control" id="profPhone" />
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" id="cancelProfileModal">Cancel</button>
            <button type="submit" class="btn btn-primary">Save Changes</button>
          </div>
        </form>
      </div>
    `;
    document.body.appendChild(modal);

    const close = () => modal.classList.remove('open');
    document.getElementById('closeProfileModal').addEventListener('click', close);
    document.getElementById('cancelProfileModal').addEventListener('click', close);
    document.getElementById('profileForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const s = getSession();
      s.name = document.getElementById('profName').value.trim();
      s.department = document.getElementById('profDept').value.trim();
      s.phone = document.getElementById('profPhone').value.trim();
      setData(STORAGE_KEYS.SESSION, s);

      const users = getData(STORAGE_KEYS.USERS);
      const idx = users.findIndex((u) => u.email === s.email);
      if (idx > -1) {
        users[idx] = { ...users[idx], name: s.name, department: s.department, phone: s.phone };
        setData(STORAGE_KEYS.USERS, users);
      }
      close();
      showToast('Profile updated successfully', 'success');
      setTimeout(() => location.reload(), 400);
    });
  }

  document.getElementById('profName').value = session.name || '';
  document.getElementById('profEmail').value = session.email || '';
  document.getElementById('profRole').value = (session.role || '').toUpperCase();
  document.getElementById('profDept').value = session.department || '';
  document.getElementById('profPhone').value = session.phone || '';
  modal.classList.add('open');
}
