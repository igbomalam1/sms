import { DemoStore } from './types';

const today = new Date();
const iso = (d: Date) => d.toISOString().slice(0, 10);
const todayStr = iso(today);

export const DEMO_KEY = 'sms_demo_store_v1';

export function createSeed(): DemoStore {
  return {
    settings: {
      schoolName: 'DevI Software Academy',
      session: '2025/2026',
      term: 'First Term',
      currency: 'NGN',
      slogan: 'Excellence in Education',
      address: 'DevI Software Academy, Nigeria',
      phone: '+2349042714164',
      email: 'hello@devicodes.com',
      primaryColor: '#2563eb',
      accentColor: '#7c3aed',
    },
    users: [
      { id: 'u_owner', role: 'super_admin', name: 'Mrs. Amina Okafor', email: 'owner@school.com', password: 'demo123', department: 'Management' },
      { id: 'u_admin', role: 'admin', name: 'Mr. Chinedu Eze', email: 'admin@school.com', password: 'demo123', department: 'Administration' },
      { id: 'u_principal', role: 'principal', name: 'Dr. Grace Adeyemi', email: 'principal@school.com', password: 'demo123', department: 'Administration' },
      { id: 'u_vp', role: 'vice_principal', name: 'Mr. Sola Bakare', email: 'vp@school.com', password: 'demo123', department: 'Administration' },
      { id: 'u_bursar', role: 'accountant', name: 'Mrs. Funke Balogun', email: 'bursar@school.com', password: 'demo123', department: 'Finance', staffId: 'STF-ACC-001' },
      { id: 'u_exam', role: 'examiner', name: 'Mr. Tunde Lawal', email: 'examiner@school.com', password: 'demo123', department: 'Academics', staffId: 'STF-EXM-001' },
      { id: 'u_ict', role: 'ict', name: 'Mr. Ibrahim Musa', email: 'ict@school.com', password: 'demo123', department: 'ICT', staffId: 'STF-ICT-001' },
      { id: 'u_teacher1', role: 'teacher', name: 'Mr. Adebayo Johnson', email: 'teacher@school.com', password: 'demo123', staffId: 'STF-TCH-001', department: 'Science', assignedClassIds: ['JSS2A', 'SSS1A'], assignedSubjectIds: ['MTH', 'BSC'] },
      { id: 'u_teacher2', role: 'teacher', name: 'Mrs. Ngozi Uche', email: 'teacher2@school.com', password: 'demo123', staffId: 'STF-TCH-002', department: 'Languages', assignedClassIds: ['JSS2A'], assignedSubjectIds: ['ENG'] },
      { id: 'u_usman', role: 'teacher', name: 'Usman', email: 'usman@school.com', password: 'demo123', staffId: 'STAFF-001', department: 'ICT' },
      { id: 'u_gate', role: 'gate', name: 'Mr. Musa Garba', email: 'gate@school.com', password: 'demo123', staffId: 'STF-GAT-001', department: 'Security' },
      { id: 'u_librarian', role: 'librarian', name: 'Ms. Kemi Ojo', email: 'library@school.com', password: 'demo123', staffId: 'STF-LIB-001', department: 'Library' },
      { id: 'u_transport', role: 'transport', name: 'Mr. Emeka Obi', email: 'transport@school.com', password: 'demo123', staffId: 'STF-TRN-001', department: 'Transport' },
      { id: 'u_parent', role: 'parent', name: 'Mr. & Mrs. Doe', email: 'parent@school.com', password: 'demo123', phone: '+2348012345678', linkedStudentIds: ['s1', 's2'] },
      { id: 'u_parent2', role: 'parent', name: 'Mrs. Sarah Williams', email: 'parent2@school.com', password: 'demo123', phone: '+2348098765432', linkedStudentIds: ['s3'] },
      { id: 'u_student1', role: 'student', name: 'John Doe', email: 'student@school.com', password: 'demo123', admissionNo: 'STU-001' },
    ],
    students: [
      { id: 's1', admissionNo: 'STU-001', firstName: 'John', lastName: 'Doe', gender: 'Male', classId: 'JSS2A', className: 'JSS 2A', arm: 'A', section: 'Junior Secondary', parentId: 'u_parent', parentName: 'Mr. & Mrs. Doe', status: 'active' },
      { id: 's2', admissionNo: 'STU-002', firstName: 'Jane', lastName: 'Doe', gender: 'Female', classId: 'PRI5B', className: 'Primary 5B', arm: 'B', section: 'Primary', parentId: 'u_parent', parentName: 'Mr. & Mrs. Doe', status: 'active' },
      { id: 's3', admissionNo: 'STU-003', firstName: 'Samuel', lastName: 'Williams', gender: 'Male', classId: 'SSS1A', className: 'SSS 1A', arm: 'A', section: 'Senior Secondary', parentId: 'u_parent2', parentName: 'Mrs. Sarah Williams', status: 'active' },
      { id: 's4', admissionNo: 'STU-004', firstName: 'Aisha', lastName: 'Bello', gender: 'Female', classId: 'JSS2A', className: 'JSS 2A', arm: 'A', section: 'Junior Secondary', parentId: 'u_parent2', parentName: 'Mrs. Sarah Williams', status: 'active' },
    ],
    staff: [
      { id: 'st1', staffId: 'STF-TCH-001', name: 'Mr. Adebayo Johnson', role: 'teacher', email: 'teacher@school.com', phone: '+234800000001', department: 'Science', status: 'active', basicSalary: 180000, allowances: 40000, deductions: 15000 },
      { id: 'st2', staffId: 'STF-TCH-002', name: 'Mrs. Ngozi Uche', role: 'teacher', email: 'teacher2@school.com', phone: '+234800000002', department: 'Languages', status: 'active', basicSalary: 170000, allowances: 35000, deductions: 12000 },
      { id: 'st3', staffId: 'STF-ACC-001', name: 'Mrs. Funke Balogun', role: 'accountant', email: 'bursar@school.com', phone: '+234800000003', department: 'Finance', status: 'active', basicSalary: 200000, allowances: 50000, deductions: 20000 },
      { id: 'st4', staffId: 'STF-GAT-001', name: 'Mr. Musa Garba', role: 'gate', email: 'gate@school.com', phone: '+234800000004', department: 'Security', status: 'active', basicSalary: 80000, allowances: 15000, deductions: 5000 },
      { id: 'st5', staffId: 'STF-EXM-001', name: 'Mr. Tunde Lawal', role: 'examiner', email: 'examiner@school.com', phone: '+234800000005', department: 'Academics', status: 'active', basicSalary: 190000, allowances: 40000, deductions: 15000 },
      { id: 'st_usman', staffId: 'STAFF-001', name: 'Usman', role: 'teacher', email: 'usman@school.com', phone: '+2349042714164', department: 'ICT', status: 'active', basicSalary: 150000, allowances: 30000, deductions: 10000 },
    ],
    staffAttendanceCodes: [
      { id: 'code1', staffId: 'STF-TCH-001', staffName: 'Mr. Adebayo Johnson', code: 'TCH-4821', date: todayStr, used: false, createdAt: new Date().toISOString() },
      { id: 'code2', staffId: 'STF-TCH-002', staffName: 'Mrs. Ngozi Uche', code: 'TCH-7732', date: todayStr, used: false, createdAt: new Date().toISOString() },
      { id: 'code3', staffId: 'STF-ACC-001', staffName: 'Mrs. Funke Balogun', code: 'ACC-1190', date: todayStr, used: false, createdAt: new Date().toISOString() },
      { id: 'code4', staffId: 'STF-GAT-001', staffName: 'Mr. Musa Garba', code: 'GAT-5501', date: todayStr, used: true, usedAt: new Date().toISOString(), createdAt: new Date().toISOString() },
      { id: 'code_usman', staffId: 'STAFF-001', staffName: 'Usman', code: 'STAFF00', date: todayStr, used: false, createdAt: new Date().toISOString() },
    ],
    staffAttendance: [
      { id: 'sa1', staffId: 'STF-GAT-001', staffName: 'Mr. Musa Garba', role: 'gate', date: todayStr, time: '07:10 AM', status: 'present', method: 'code' },
      { id: 'sa2', staffId: 'STF-TCH-002', staffName: 'Mrs. Ngozi Uche', role: 'teacher', date: todayStr, time: '07:45 AM', status: 'present', method: 'code' },
    ],
    studentAttendance: [
      { id: 'sta1', studentId: 's1', studentName: 'John Doe', className: 'JSS 2A', date: todayStr, submittedByParentId: 'u_parent', submittedAt: new Date().toISOString(), status: 'pending_verification' },
      { id: 'sta2', studentId: 's2', studentName: 'Jane Doe', className: 'Primary 5B', date: todayStr, submittedByParentId: 'u_parent', submittedAt: new Date().toISOString(), status: 'verified', verifiedBy: 'Mr. Adebayo Johnson', verifiedAt: new Date().toISOString() },
    ],
    feeSchedules: [
      { id: 'fs1', name: 'Tuition Fee', amount: 150000, term: 'First Term', session: '2025/2026', section: 'Junior Secondary', compulsory: true },
      { id: 'fs2', name: 'Development Levy', amount: 25000, term: 'First Term', session: '2025/2026', section: 'All', compulsory: true },
      { id: 'fs3', name: 'Tuition Fee', amount: 100000, term: 'First Term', session: '2025/2026', section: 'Primary', compulsory: true },
      { id: 'fs4', name: 'Tuition Fee', amount: 200000, term: 'First Term', session: '2025/2026', section: 'Senior Secondary', compulsory: true },
    ],
    payments: [
      { id: 'p1', studentId: 's1', studentName: 'John Doe', className: 'JSS 2A', section: 'Junior Secondary', term: 'First Term', session: '2025/2026', amountDue: 175000, amountPaid: 100000, balance: 75000, status: 'partial', method: 'bank_transfer', reference: 'TRX-1001' },
      { id: 'p2', studentId: 's2', studentName: 'Jane Doe', className: 'Primary 5B', section: 'Primary', term: 'First Term', session: '2025/2026', amountDue: 125000, amountPaid: 125000, balance: 0, status: 'paid', method: 'paystack', reference: 'TRX-1002' },
      { id: 'p3', studentId: 's3', studentName: 'Samuel Williams', className: 'SSS 1A', section: 'Senior Secondary', term: 'First Term', session: '2025/2026', amountDue: 225000, amountPaid: 0, balance: 225000, status: 'unpaid' },
      { id: 'p4', studentId: 's4', studentName: 'Aisha Bello', className: 'JSS 2A', section: 'Junior Secondary', term: 'First Term', session: '2025/2026', amountDue: 175000, amountPaid: 50000, balance: 125000, status: 'pending_approval', method: 'bank_transfer', reference: 'TRX-1004', submittedAt: new Date().toISOString(), notes: 'Transfer receipt submitted by parent' },
    ],
    transactions: [
      { id: 't1', paymentId: 'p1', studentId: 's1', studentName: 'John Doe', amount: 100000, method: 'Bank Transfer', reference: 'TRX-1001', date: '2026-01-15', status: 'approved', recordedBy: 'Parent', approvedBy: 'Mrs. Funke Balogun', approvedAt: '2026-01-15' },
      { id: 't2', paymentId: 'p2', studentId: 's2', studentName: 'Jane Doe', amount: 125000, method: 'Paystack', reference: 'TRX-1002', date: '2026-01-10', status: 'approved', recordedBy: 'System', approvedBy: 'System', approvedAt: '2026-01-10' },
      { id: 't3', paymentId: 'p4', studentId: 's4', studentName: 'Aisha Bello', amount: 50000, method: 'Bank Transfer', reference: 'TRX-1004', date: todayStr, status: 'pending', recordedBy: 'Mrs. Sarah Williams' },
    ],
    examSubmissions: [
      {
        id: 'ex1',
        teacherId: 'u_teacher1',
        teacherName: 'Mr. Adebayo Johnson',
        classId: 'JSS2A',
        className: 'JSS 2A',
        subject: 'Mathematics',
        session: '2025/2026',
        term: 'First Term',
        examType: 'First Term Examination',
        durationMinutes: 90,
        totalMarks: 60,
        instructions: 'Answer all questions. Show workings clearly.',
        status: 'approved',
        questions: [
          { id: 'q1', type: 'objective', text: 'Simplify: 2x + 3x', options: ['5', '5x', '6x', 'x'], correctIndex: 1, marks: 2 },
          { id: 'q2', type: 'objective', text: 'What is the LCM of 4 and 6?', options: ['6', '8', '12', '24'], correctIndex: 2, marks: 2 },
          { id: 'q3', type: 'theory', text: 'Solve for x: 3x - 7 = 11. Show all steps.', marks: 6 },
        ],
        submittedAt: new Date().toISOString(),
        approvedAt: new Date().toISOString(),
        approvedBy: 'Mr. Tunde Lawal',
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'ex2',
        teacherId: 'u_teacher2',
        teacherName: 'Mrs. Ngozi Uche',
        classId: 'JSS2A',
        className: 'JSS 2A',
        subject: 'English Language',
        session: '2025/2026',
        term: 'First Term',
        examType: 'First Term Examination',
        durationMinutes: 90,
        totalMarks: 60,
        instructions: 'Answer all questions.',
        status: 'submitted',
        questions: [
          { id: 'q1', type: 'objective', text: 'Choose the correct option: She ____ to school every day.', options: ['go', 'goes', 'going', 'gone'], correctIndex: 1, marks: 2 },
          { id: 'q2', type: 'theory', text: 'Write a short essay on "My School". (Not less than 150 words)', marks: 20 },
        ],
        submittedAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'ex3',
        teacherId: 'u_teacher1',
        teacherName: 'Mr. Adebayo Johnson',
        classId: 'JSS2A',
        className: 'JSS 2A',
        subject: 'Basic Science',
        session: '2025/2026',
        term: 'First Term',
        examType: 'First Term Examination',
        durationMinutes: 60,
        totalMarks: 50,
        instructions: 'Answer all questions.',
        status: 'not_started',
        questions: [],
        updatedAt: new Date().toISOString(),
      },
    ],
    results: [
      { id: 'r1', studentId: 's1', studentName: 'John Doe', className: 'JSS 2A', subject: 'Mathematics', term: 'First Term', session: '2025/2026', ca1: 10, ca2: 15, exam: 55, total: 80, grade: 'A', remark: 'Excellent', teacherId: 'u_teacher1', status: 'published', approvedBy: 'Mr. Chinedu Eze', publishedAt: new Date().toISOString() },
      { id: 'r2', studentId: 's1', studentName: 'John Doe', className: 'JSS 2A', subject: 'English Language', term: 'First Term', session: '2025/2026', ca1: 8, ca2: 12, exam: 48, total: 68, grade: 'B', remark: 'Very Good', teacherId: 'u_teacher2', status: 'approved' },
      { id: 'r3', studentId: 's4', studentName: 'Aisha Bello', className: 'JSS 2A', subject: 'Mathematics', term: 'First Term', session: '2025/2026', ca1: 9, ca2: 14, exam: 50, total: 73, grade: 'A', remark: 'Excellent', teacherId: 'u_teacher1', status: 'submitted' },
    ],
    announcements: [
      { id: 'a1', title: 'Mid-Term Break', message: 'School will be closed on Friday for mid-term break.', audience: 'all', authorId: 'u_admin', authorName: 'Mr. Chinedu Eze', status: 'approved', createdAt: new Date().toISOString(), approvedBy: 'Dr. Grace Adeyemi', approvedAt: new Date().toISOString() },
      { id: 'a2', title: 'JSS 2A Homework Reminder', message: 'Please submit your Mathematics assignment by Monday.', audience: 'parents', authorId: 'u_teacher1', authorName: 'Mr. Adebayo Johnson', status: 'pending_approval', createdAt: new Date().toISOString() },
    ],
    notifications: [
      { id: 'n1', toRole: 'parent', toUserId: 'u_parent', title: 'Payment Reminder', message: 'Outstanding balance of NGN 75,000 for John Doe (JSS 2A).', date: new Date().toISOString(), read: false, type: 'warning' },
      { id: 'n2', toRole: 'teacher', toUserId: 'u_teacher1', title: 'Attendance Pending', message: 'A parent has submitted arrival for John Doe. Please verify.', date: new Date().toISOString(), read: false, type: 'info' },
      { id: 'n3', toRole: 'examiner', title: 'Exam Submitted', message: 'Mrs. Ngozi Uche submitted English Language exam for JSS 2A.', date: new Date().toISOString(), read: false, type: 'info' },
    ],
    payroll: [
      { id: 'pr1', staffId: 'STF-TCH-001', staffName: 'Mr. Adebayo Johnson', month: '2026-04', basic: 180000, allowances: 40000, deductions: 15000, net: 205000, status: 'approved', approvedBy: 'Mrs. Funke Balogun' },
      { id: 'pr2', staffId: 'STF-TCH-002', staffName: 'Mrs. Ngozi Uche', month: '2026-04', basic: 170000, allowances: 35000, deductions: 12000, net: 193000, status: 'draft' },
    ],
    admissions: [
      { id: 'adm1', studentName: 'Precious Nwosu', parentName: 'Mr. Emeka Nwosu', phone: '+2348022223333', classApplied: 'JSS 1A', amount: 150000, status: 'new', date: todayStr },
      { id: 'adm2', studentName: 'David Osei', parentName: 'Mrs. Abena Osei', phone: '+2348044445555', classApplied: 'Primary 3A', amount: 100000, status: 'approved', date: todayStr },
    ],
    books: [
      { id: 'bk1', title: 'New General Mathematics 2', author: 'M. F. Macrae', isbn: '978-978-123-001', totalCopies: 12, availableCopies: 9 },
      { id: 'bk2', title: 'Essential English Grammar', author: 'R. Quirk', isbn: '978-978-123-002', totalCopies: 10, availableCopies: 10 },
      { id: 'bk3', title: 'Basic Science for Junior Secondary', author: 'P. N. Okeke', isbn: '978-978-123-003', totalCopies: 8, availableCopies: 5 },
    ],
    routes: [
      { id: 'rt1', routeName: 'Ikeja - Ogba - School', driver: 'Mr. Segun Ade', busNumber: 'LAG-421-XA', capacity: 24 },
      { id: 'rt2', routeName: 'Yaba - Surulere - School', driver: 'Mr. Bola Rauf', busNumber: 'LAG-118-KJ', capacity: 18 },
    ],
    gateLogs: [
      { id: 'gl1', date: todayStr, visitorName: 'Mr. Emeka Nwosu', purpose: 'Admission enquiry', timeIn: '09:12 AM' },
      { id: 'gl2', date: todayStr, visitorName: 'Mrs. Abena Osei', purpose: 'Pick up child', studentName: 'David Osei', timeIn: '02:05 PM', timeOut: '02:24 PM' },
    ],
    assignments: [
      { id: 'as1', title: 'Algebra Practice Set', subject: 'Mathematics', className: 'JSS 2A', teacherId: 'u_teacher1', dueDate: todayStr, status: 'active' },
      { id: 'as2', title: 'Essay: My School', subject: 'English Language', className: 'JSS 2A', teacherId: 'u_teacher2', dueDate: todayStr, status: 'active' },
      { id: 'as3', title: 'Photosynthesis Worksheet', subject: 'Basic Science', className: 'JSS 2A', teacherId: 'u_teacher1', dueDate: todayStr, status: 'closed' },
    ],
    auditLogs: [
      { id: 'al1', actorId: 'u_bursar', actorName: 'Mrs. Funke Balogun', action: 'PAYMENT_APPROVED', details: 'Approved TRX-1001 for John Doe (NGN 100,000)', date: new Date().toISOString() },
    ],
  };
}

/**
 * Demo staff seeded for daily check-in: Usman / STAFF-001, code STAFF00.
 * Browsers with an older localStorage store keep their own staff and code
 * arrays after the merge in loadStore(), so this upserts the demo staff
 * account and a fresh single-use code for TODAY on every load. Without it,
 * the daily code would go stale whenever the demo store was created on an
 * earlier day.
 */
export function ensureDemoStaff(store: DemoStore): DemoStore {
  const todayStr = iso(new Date());
  const staffId = 'STAFF-001';

  let users = store.users;
  if (!users.some(u => u.staffId === staffId)) {
    users = [
      ...users,
      { id: 'u_usman', role: 'teacher', name: 'Usman', email: 'usman@school.com', password: 'demo123', staffId, department: 'ICT' },
    ];
  }

  let staff = store.staff;
  if (!staff.some(s => s.staffId === staffId)) {
    staff = [
      { id: 'st_usman', staffId, name: 'Usman', role: 'teacher', email: 'usman@school.com', phone: '+2349042714164', department: 'ICT', status: 'active', basicSalary: 150000, allowances: 30000, deductions: 10000 },
      ...staff,
    ];
  }

  let staffAttendanceCodes = store.staffAttendanceCodes;
  if (!staffAttendanceCodes.some(c => c.staffId === staffId && c.date === todayStr)) {
    staffAttendanceCodes = [
      { id: uid2('code'), staffId, staffName: 'Usman', code: 'STAFF00', date: todayStr, used: false, createdAt: new Date().toISOString() },
      ...staffAttendanceCodes,
    ];
  }

  return { ...store, users, staff, staffAttendanceCodes };
}

function uid2(prefix: string): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
}
