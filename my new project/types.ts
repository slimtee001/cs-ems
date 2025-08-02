export enum EmployeeStatus {
  Active = 'Active',
  OnLeave = 'On Leave',
  Sabbatical = 'Sabbatical',
  Retired = 'Retired',
}

export enum RecordType {
  Publication = 'Publication',
  Conference = 'Conference Attended',
  CourseTaught = 'Course Taught',
  Supervision = 'Project Supervision',
  AdminRole = 'Administrative Role',
  Workshop = 'Workshop',
}

export enum Level {
  ND1 = 'ND I',
  ND2 = 'ND II',
  HND1 = 'HND I',
  HND2 = 'HND II',
}

export enum AttendanceStatus {
    Present = 'Present',
    Absent = 'Absent',
}

export interface Employee {
  id: string;
  name: string;
  title: string;
  rank: string;
  department: string;
  avatarUrl: string;
  status: EmployeeStatus;
  email: string;
  phone: string;
}

export interface Payroll {
  id: string;
  employeeId: string;
  month: string;
  year: number;
  baseSalary: number;
  allowances: number;
  deductions: number;
  netSalary: number;
  status: 'Paid' | 'Pending';
}

export interface AcademicRecord {
  id: string;
  employeeId: string;
  type: RecordType;
  title: string;
  date: string;
  description: string;
}

export interface Course {
  code: string;
  title: string;
  level: Level;
  creditUnits: number;
}

export interface CourseAllocation {
  id: string;
  courseCode: string;
  employeeId: string | null;
}

export interface AttendanceRecord {
    id: string;
    employeeId: string;
    courseCode: string;
    date: string;
    time: string;
    status: AttendanceStatus;
    remarks: string;
}

export type ViewType = 'dashboard' | 'employees' | 'payroll' | 'records' | 'chat' | 'course-allocation' | 'attendance';

export interface Message {
  sender: 'admin' | 'employee';
  content: string;
  timestamp: string;
}

export interface DirectMessage {
  id: string;
  employeeId: string;
  messages: Message[];
}