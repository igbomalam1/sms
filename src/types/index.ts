export type UserRole = "admin" | "teacher" | "student" | "parent";

export interface Profile {
  id: string;
  user_id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  role: UserRole;
  avatar_url?: string;
  created_at: string;
  updated_at: string;
}

export interface School {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  website?: string;
  slogan?: string;
  logo_url?: string;
  vision?: string;
  mission?: string;
  about?: string;
  principal_message?: string;
  principal_name?: string;
  principal_image_url?: string;
  created_at: string;
}

export interface Class {
  id: string;
  name: string;
  section: string;
  description?: string;
  class_teacher_id?: string;
  academic_year: string;
  created_at: string;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  description?: string;
  teacher_id?: string;
  class_id?: string;
  created_at: string;
}

export interface Student {
  id: string;
  user_id: string;
  admission_number: string;
  first_name: string;
  last_name: string;
  date_of_birth?: string;
  gender?: string;
  address?: string;
  phone?: string;
  email: string;
  class_id?: string;
  guardian_name?: string;
  guardian_phone?: string;
  guardian_email?: string;
  enrollment_date: string;
  status: "active" | "inactive" | "graduated" | "suspended";
  created_at: string;
}

export interface Teacher {
  id: string;
  user_id: string;
  staff_id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  qualification?: string;
  specialization?: string;
  date_of_birth?: string;
  gender?: string;
  address?: string;
  joined_date: string;
  status: "active" | "inactive" | "suspended";
  created_at: string;
}

export interface Fee {
  id: string;
  name: string;
  description?: string;
  amount: number;
  class_id?: string;
  term: string;
  academic_year: string;
  due_date: string;
  is_compulsory: boolean;
  created_at: string;
}

export interface Payment {
  id: string;
  student_id: string;
  fee_id: string;
  amount_paid: number;
  balance: number;
  payment_method: string;
  reference: string;
  status: "pending" | "completed" | "failed" | "refunded";
  paid_at?: string;
  created_at: string;
}

export interface Result {
  id: string;
  student_id: string;
  subject_id: string;
  class_id: string;
  term: string;
  academic_year: string;
  ca_score?: number;
  exam_score?: number;
  total_score?: number;
  grade?: string;
  remark?: string;
  created_at: string;
}

export interface Attendance {
  id: string;
  student_id: string;
  class_id: string;
  date: string;
  status: "present" | "absent" | "late" | "excused";
  remark?: string;
  created_at: string;
}

export interface CBTExam {
  id: string;
  title: string;
  description?: string;
  class_id: string;
  subject_id: string;
  duration_minutes: number;
  total_questions: number;
  pass_score: number;
  instructions?: string;
  is_practice: boolean;
  scheduled_at?: string;
  ends_at?: string;
  status: "draft" | "published" | "in_progress" | "completed";
  created_at: string;
}

export interface CBTQuestion {
  id: string;
  exam_id: string;
  question_text: string;
  options: string[];
  correct_option: number;
  marks: number;
  created_at: string;
}

export interface CBTAttempt {
  id: string;
  exam_id: string;
  student_id: string;
  started_at: string;
  submitted_at?: string;
  score?: number;
  total_marks?: number;
  status: "in_progress" | "submitted" | "graded";
  created_at: string;
}

export interface Assignment {
  id: string;
  title: string;
  description?: string;
  class_id: string;
  subject_id: string;
  teacher_id: string;
  due_date: string;
  total_marks: number;
  attachment_url?: string;
  created_at: string;
}

export interface Submission {
  id: string;
  assignment_id: string;
  student_id: string;
  content?: string;
  attachment_url?: string;
  submitted_at: string;
  score?: number;
  feedback?: string;
  status: "submitted" | "graded" | "late";
  created_at: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  subject_id?: string;
  teacher_id: string;
  thumbnail_url?: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  is_published: boolean;
  created_at: string;
}

export interface Lesson {
  id: string;
  course_id: string;
  title: string;
  content?: string;
  video_url?: string;
  duration_minutes?: number;
  order: number;
  attachment_url?: string;
  created_at: string;
}

export interface Gallery {
  id: string;
  title: string;
  description?: string;
  image_url: string;
  category: "events" | "activities" | "achievements" | "general";
  created_at: string;
}

export interface News {
  id: string;
  title: string;
  content: string;
  excerpt?: string;
  image_url?: string;
  author_id: string;
  is_published: boolean;
  published_at?: string;
  created_at: string;
}

export interface Event {
  id: string;
  title: string;
  description?: string;
  event_date: string;
  start_time?: string;
  end_time?: string;
  location?: string;
  image_url?: string;
  category: string;
  is_public: boolean;
  created_at: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  image_url?: string;
  rating: number;
  is_published: boolean;
  created_at: string;
}

export interface NoticeBoard {
  id: string;
  title: string;
  content: string;
  priority: "low" | "medium" | "high" | "urgent";
  target_audience: ("all" | "students" | "teachers" | "parents")[];
  is_published: boolean;
  expires_at?: string;
  created_at: string;
}

export interface Timetable {
  id: string;
  class_id: string;
  subject_id: string;
  teacher_id: string;
  day_of_week: number;
  start_time: string;
  end_time: string;
  room?: string;
  created_at: string;
}

export interface Enrollment {
  id: string;
  student_id: string;
  class_id: string;
  academic_year: string;
  enrolled_at: string;
  status: "active" | "completed" | "withdrawn";
}
