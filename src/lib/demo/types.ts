export type Role =
  | 'super_admin'
  | 'admin'
  | 'principal'
  | 'vice_principal'
  | 'accountant'
  | 'examiner'
  | 'ict'
  | 'teacher'
  | 'gate'
  | 'parent'
  | 'student'
  | 'librarian'
  | 'transport';

export interface DemoUser {
  id: string;
  role: Role;
  name: string;
  email: string;
  password: string;
  staffId?: string;
  admissionNo?: string;
  phone?: string;
  department?: string;
  linkedStudentIds?: string[]; // parent
  assignedClassIds?: string[]; // teacher
  assignedSubjectIds?: string[]; // teacher
}

export interface Student {
  id: string;
  admissionNo: string;
  firstName: string;
  lastName: string;
  gender: 'Male' | 'Female';
  classId: string;
  className: string;
  arm: string;
  section: 'Nursery' | 'Primary' | 'Junior Secondary' | 'Senior Secondary';
  parentId: string;
  parentName: string;
  status: 'active' | 'inactive' | 'graduated';
  dob?: string;
  photo?: string;
}

export interface Staff {
  id: string;
  staffId: string;
  name: string;
  role: Role;
  email: string;
  phone: string;
  department: string;
  status: 'active' | 'inactive';
  basicSalary: number;
  allowances: number;
  deductions: number;
}

export interface StaffAttendanceCode {
  id: string;
  staffId: string;
  staffName: string;
  code: string;
  date: string; // YYYY-MM-DD
  used: boolean;
  usedAt?: string;
  createdAt: string;
}

export interface StaffAttendanceRecord {
  id: string;
  staffId: string;
  staffName: string;
  role: Role;
  date: string;
  time: string;
  status: 'present' | 'late' | 'absent';
  method: 'code' | 'manual';
}

export interface StudentAttendanceRecord {
  id: string;
  studentId: string;
  studentName: string;
  className: string;
  date: string;
  submittedByParentId: string;
  submittedAt: string;
  status: 'pending_verification' | 'verified' | 'rejected';
  verifiedBy?: string;
  verifiedAt?: string;
  checkoutAt?: string;
  checkoutBy?: string;
  pickedUpBy?: string;
}

export interface FeeScheduleItem {
  id: string;
  name: string;
  amount: number;
  term: string;
  session: string;
  section: 'Nursery' | 'Primary' | 'Junior Secondary' | 'Senior Secondary' | 'All';
  compulsory: boolean;
}

export interface PaymentRecord {
  id: string;
  studentId: string;
  studentName: string;
  className: string;
  section: string;
  term: string;
  session: string;
  amountDue: number;
  amountPaid: number;
  balance: number;
  status: 'paid' | 'partial' | 'unpaid' | 'pending_approval';
  method?: string;
  reference?: string;
  submittedAt?: string;
  approvedAt?: string;
  approvedBy?: string;
  notes?: string;
  evidence?: string;
}

export interface PaymentTransaction {
  id: string;
  paymentId: string;
  studentId: string;
  studentName: string;
  amount: number;
  method: string;
  reference: string;
  date: string;
  status: 'pending' | 'approved' | 'rejected';
  recordedBy: string;
  approvedBy?: string;
  approvedAt?: string;
}

export interface ExamQuestion {
  id: string;
  text: string;
  options?: string[]; // objective
  correctIndex?: number;
  marks: number;
  type: 'objective' | 'theory';
}

export interface ExamSubmission {
  id: string;
  teacherId: string;
  teacherName: string;
  classId: string;
  className: string;
  subject: string;
  session: string;
  term: string;
  examType: string;
  durationMinutes: number;
  totalMarks: number;
  instructions: string;
  status: 'not_started' | 'draft' | 'submitted' | 'approved' | 'returned';
  questions: ExamQuestion[];
  submittedAt?: string;
  approvedAt?: string;
  approvedBy?: string;
  returnedReason?: string;
  updatedAt: string;
}

export interface ResultRecord {
  id: string;
  studentId: string;
  studentName: string;
  className: string;
  subject: string;
  term: string;
  session: string;
  ca1: number;
  ca2: number;
  exam: number;
  total: number;
  grade: string;
  remark: string;
  teacherId: string;
  status: 'draft' | 'submitted' | 'approved' | 'published' | 'returned';
  approvedBy?: string;
  approvedAt?: string;
  publishedAt?: string;
}

export interface Announcement {
  id: string;
  title: string;
  message: string;
  audience: 'all' | 'parents' | 'teachers' | 'students';
  authorId: string;
  authorName: string;
  status: 'draft' | 'pending_approval' | 'approved' | 'rejected' | 'sent';
  channel?: 'in_app' | 'sms' | 'email';
  createdAt: string;
  approvedBy?: string;
  approvedAt?: string;
  sentAt?: string;
}

export interface AdmissionApplication {
  id: string;
  studentName: string;
  parentName: string;
  phone: string;
  classApplied: string;
  amount: number;
  status: 'new' | 'approved' | 'rejected' | 'enrolled';
  date: string;
}

export interface LibraryBook {
  id: string;
  title: string;
  author: string;
  isbn: string;
  totalCopies: number;
  availableCopies: number;
}

export interface TransportRoute {
  id: string;
  routeName: string;
  driver: string;
  busNumber: string;
  capacity: number;
}

export interface GateLog {
  id: string;
  date: string;
  visitorName: string;
  purpose: string;
  studentName?: string;
  timeIn: string;
  timeOut?: string;
}

export interface Assignment {
  id: string;
  title: string;
  subject: string;
  className: string;
  teacherId: string;
  dueDate: string;
  status: 'active' | 'closed';
}

export interface Notification {
  id: string;
  toRole?: Role;
  toUserId?: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
  type: 'info' | 'success' | 'warning';
}

export interface PayrollRecord {
  id: string;
  staffId: string;
  staffName: string;
  month: string; // YYYY-MM
  basic: number;
  allowances: number;
  deductions: number;
  net: number;
  status: 'draft' | 'approved' | 'paid';
  approvedBy?: string;
  paidAt?: string;
}

export interface AuditLog {
  id: string;
  actorId: string;
  actorName: string;
  action: string;
  details: string;
  date: string;
}

export interface DemoStore {
  users: DemoUser[];
  students: Student[];
  staff: Staff[];
  staffAttendanceCodes: StaffAttendanceCode[];
  staffAttendance: StaffAttendanceRecord[];
  studentAttendance: StudentAttendanceRecord[];
  feeSchedules: FeeScheduleItem[];
  payments: PaymentRecord[];
  transactions: PaymentTransaction[];
  examSubmissions: ExamSubmission[];
  results: ResultRecord[];
  announcements: Announcement[];
  notifications: Notification[];
  payroll: PayrollRecord[];
  auditLogs: AuditLog[];
  admissions: AdmissionApplication[];
  books: LibraryBook[];
  routes: TransportRoute[];
  gateLogs: GateLog[];
  assignments: Assignment[];
  settings: {
    schoolName: string;
    session: string;
    term: string;
    currency: string;
    slogan: string;
    address: string;
    phone: string;
    email: string;
    primaryColor: string;
    accentColor: string;
  };
}
