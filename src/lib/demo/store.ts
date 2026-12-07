import { createSeed, DEMO_KEY, ensureDemoStaff } from './seed';
import type { DemoStore, DemoUser, Role } from './types';

const SESSION_KEY = 'sms_demo_session_v1';

export function loadStore(): DemoStore {
  if (typeof window === 'undefined') return createSeed();
  try {
    const raw = localStorage.getItem(DEMO_KEY);
    if (!raw) {
      const seed = createSeed();
      localStorage.setItem(DEMO_KEY, JSON.stringify(seed));
      return seed;
    }
    const parsed = JSON.parse(raw) as DemoStore;
    // basic shape check
    if (!parsed || !Array.isArray(parsed.users) || !Array.isArray(parsed.students)) {
      const seed = createSeed();
      localStorage.setItem(DEMO_KEY, JSON.stringify(seed));
      return seed;
    }
    // keep older demo stores compatible with newly added modules
    const seed = createSeed();
    const merged: DemoStore = {
      ...seed,
      ...parsed,
      settings: { ...seed.settings, ...(parsed.settings || {}) },
      admissions: parsed.admissions ?? seed.admissions,
      books: parsed.books ?? seed.books,
      routes: parsed.routes ?? seed.routes,
      gateLogs: parsed.gateLogs ?? seed.gateLogs,
      assignments: parsed.assignments ?? seed.assignments,
    };
    return ensureDemoStaff(merged);
  } catch {
    const seed = createSeed();
    try { localStorage.setItem(DEMO_KEY, JSON.stringify(seed)); } catch {}
    return seed;
  }
}

export function saveStore(store: DemoStore) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(DEMO_KEY, JSON.stringify(store));
}

export function resetStore(): DemoStore {
  const seed = createSeed();
  if (typeof window !== 'undefined') {
    localStorage.setItem(DEMO_KEY, JSON.stringify(seed));
  }
  return seed;
}

export function uid(prefix = 'id'): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}${Date.now().toString(36).slice(-4)}`;
}

export function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export function nowISO(): string {
  return new Date().toISOString();
}

export function formatTime(d: Date = new Date()): string {
  return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
}

export function getSession(): DemoUser | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as DemoUser;
  } catch {
    return null;
  }
}

export function setSession(user: DemoUser | null) {
  if (typeof window === 'undefined') return;
  if (!user) localStorage.removeItem(SESSION_KEY);
  else localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

export function roleHome(role: Role): string {
  switch (role) {
    case 'super_admin':
    case 'admin':
    case 'principal':
    case 'vice_principal':
    case 'ict':
      return '/admin/dashboard';
    case 'accountant':
      return '/admin/bursary';
    case 'examiner':
      return '/admin/exams';
    case 'teacher':
      return '/teacher/dashboard';
    case 'gate':
      return '/admin/gate';
    case 'parent':
      return '/parent/dashboard';
    case 'student':
      return '/student/dashboard';
    case 'librarian':
      return '/admin/library';
    case 'transport':
      return '/admin/transport';
    default:
      return '/auth/login';
  }
}

export function roleLabel(role: Role): string {
  const map: Record<Role, string> = {
    super_admin: 'School Owner',
    admin: 'Administrator',
    principal: 'Principal',
    vice_principal: 'Vice Principal',
    accountant: 'Bursar / Accountant',
    examiner: 'Examiner',
    ict: 'ICT Personnel',
    teacher: 'Teacher',
    gate: 'Gate Personnel',
    parent: 'Parent / Guardian',
    student: 'Student',
    librarian: 'Librarian',
    transport: 'Transport Officer',
  };
  return map[role];
}

export function can(role: Role | undefined, action: string): boolean {
  if (!role) return false;
  const adminLike: Role[] = ['super_admin', 'admin', 'principal', 'vice_principal', 'ict'];
  const allStaff: Role[] = ['super_admin','admin','principal','vice_principal','ict','accountant','examiner','teacher','gate','librarian','transport'];
  const map: Record<string, Role[] | '*'> = {
    manage_users: ['super_admin', 'admin', 'principal', 'ict'],
    manage_settings: ['super_admin', 'admin', 'principal', 'ict'],
    view_admin_dashboard: adminLike,
    manage_fees: ['super_admin', 'admin', 'principal', 'accountant'],
    approve_payments: ['super_admin', 'admin', 'principal', 'accountant'],
    view_finance: ['super_admin', 'admin', 'principal', 'accountant'],
    manage_payroll: ['super_admin', 'admin', 'principal', 'accountant'],
    manage_exams: ['super_admin', 'admin', 'principal', 'examiner', 'ict', 'teacher'],
    approve_exams: ['super_admin', 'admin', 'principal', 'examiner'],
    print_exams: ['super_admin', 'admin', 'principal', 'examiner', 'ict'],
    manage_results: ['super_admin', 'admin', 'principal', 'examiner', 'teacher'],
    approve_results: ['super_admin', 'admin', 'principal', 'examiner'],
    publish_results: ['super_admin', 'admin', 'principal'],
    view_staff_attendance: [...adminLike, 'accountant'],
    generate_codes: ['super_admin', 'admin', 'principal', 'vice_principal'],
    checkin_self: allStaff,
    verify_student_attendance: ['teacher', 'admin', 'principal', 'vice_principal', 'super_admin'],
    submit_student_arrival: ['parent'],
    view_child_records: ['parent'],
    view_own_records: ['student'],
    manage_library: ['librarian', 'admin', 'super_admin'],
    manage_transport: ['transport', 'admin', 'super_admin'],
    manage_announcements: adminLike,
    approve_announcements: ['super_admin', 'admin', 'principal'],
    gate_ops: ['gate', 'admin', 'super_admin', 'principal'],
  };
  const allowed = map[action];
  if (!allowed) return adminLike.includes(role);
  if (allowed === '*') return true;
  return (allowed as Role[]).includes(role);
}

export function gradeForScore(total: number): { grade: string; remark: string } {
  if (total >= 75) return { grade: 'A', remark: 'Excellent' };
  if (total >= 65) return { grade: 'B', remark: 'Very Good' };
  if (total >= 55) return { grade: 'C', remark: 'Good' };
  if (total >= 45) return { grade: 'D', remark: 'Fair' };
  if (total >= 40) return { grade: 'E', remark: 'Pass' };
  return { grade: 'F', remark: 'Fail' };
}

export function computeResultStatusTotals(results: {status: string}[]) {
  return {
    draft: results.filter(r => r.status === 'draft').length,
    submitted: results.filter(r => r.status === 'submitted').length,
    approved: results.filter(r => r.status === 'approved').length,
    published: results.filter(r => r.status === 'published').length,
  };
}
