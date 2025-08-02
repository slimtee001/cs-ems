import { Employee, Payroll, AcademicRecord, EmployeeStatus, RecordType, DirectMessage, Course, Level, CourseAllocation, AttendanceRecord, AttendanceStatus } from './types';

export const EMPLOYEES: Employee[] = [
  {
    id: 'EMP001',
    name: 'Mrs. Folake Akinbohun',
    title: 'Mrs.',
    rank: 'Chief Lecturer',
    department: 'Computer Science',
    avatarUrl: 'https://picsum.photos/seed/EMP001/200',
    status: EmployeeStatus.Active,
    email: 'f.akinbohun@rugipo.edu.ng',
    phone: '0801-234-5671',
  },
  {
    id: 'EMP002',
    name: 'Mrs. Jinadu',
    title: 'Mrs.',
    rank: 'Principal Lecturer',
    department: 'Computer Science',
    avatarUrl: 'https://picsum.photos/seed/EMP002/200',
    status: EmployeeStatus.Active,
    email: 'jinadu@rugipo.edu.ng',
    phone: '0801-234-5672',
  },
  {
    id: 'EMP003',
    name: 'Engr. Owa V.K.',
    title: 'Engr.',
    rank: 'Senior Lecturer',
    department: 'Computer Science',
    avatarUrl: 'https://picsum.photos/seed/EMP003/200',
    status: EmployeeStatus.Active,
    email: 'vk.owa@rugipo.edu.ng',
    phone: '0801-234-5673',
  },
  {
    id: 'EMP004',
    name: 'Mr. Ayileka',
    title: 'Mr.',
    rank: 'Lecturer I',
    department: 'Computer Science',
    avatarUrl: 'https://picsum.photos/seed/EMP004/200',
    status: EmployeeStatus.Active,
    email: 'ayileka@rugipo.edu.ng',
    phone: '0801-234-5674',
  },
  {
    id: 'EMP005',
    name: 'Mrs. Ajiboye',
    title: 'Mrs.',
    rank: 'Lecturer II',
    department: 'Computer Science',
    avatarUrl: 'https://picsum.photos/seed/EMP005/200',
    status: EmployeeStatus.OnLeave,
    email: 'ajiboye@rugipo.edu.ng',
    phone: '0801-234-5675',
  },
  {
    id: 'EMP006',
    name: 'Mr. Olojido',
    title: 'Mr.',
    rank: 'Lecturer III',
    department: 'Computer Science',
    avatarUrl: 'https://picsum.photos/seed/EMP006/200',
    status: EmployeeStatus.Active,
    email: 'olojido@rugipo.edu.ng',
    phone: '0801-234-5676',
  },
  {
    id: 'EMP007',
    name: 'Mr. Aworetan',
    title: 'Mr.',
    rank: 'Technologist',
    department: 'Computer Science',
    avatarUrl: 'https://picsum.photos/seed/EMP007/200',
    status: EmployeeStatus.Active,
    email: 'aworetan@rugipo.edu.ng',
    phone: '0801-234-5677',
  },
  {
    id: 'EMP008',
    name: 'Dr. Adebayo Adewale',
    title: 'Dr.',
    rank: 'Chief Lecturer',
    department: 'Computer Science',
    avatarUrl: 'https://picsum.photos/seed/EMP008/200',
    status: EmployeeStatus.Sabbatical,
    email: 'a.adewale@rugipo.edu.ng',
    phone: '0801-234-5678',
  },
  {
    id: 'EMP009',
    name: 'Mr. Tunde Bakare',
    title: 'Mr.',
    rank: 'Senior Lecturer',
    department: 'Computer Science',
    avatarUrl: 'https://picsum.photos/seed/EMP009/200',
    status: EmployeeStatus.Active,
    email: 't.bakare@rugipo.edu.ng',
    phone: '0801-234-5679',
  },
  {
    id: 'EMP010',
    name: 'Mrs. Chioma Okoro',
    title: 'Mrs.',
    rank: 'Lecturer I',
    department: 'Computer Science',
    avatarUrl: 'https://picsum.photos/seed/EMP010/200',
    status: EmployeeStatus.Active,
    email: 'c.okoro@rugipo.edu.ng',
    phone: '0801-234-5610',
  },
  {
    id: 'EMP011',
    name: 'Engr. Samuel Bello',
    title: 'Engr.',
    rank: 'Principal Lecturer',
    department: 'Computer Science',
    avatarUrl: 'https://picsum.photos/seed/EMP011/200',
    status: EmployeeStatus.Active,
    email: 's.bello@rugipo.edu.ng',
    phone: '0801-234-5611',
  },
  {
    id: 'EMP012',
    name: 'Ms. Fatima Aliyu',
    title: 'Ms.',
    rank: 'Lecturer II',
    department: 'Computer Science',
    avatarUrl: 'https://picsum.photos/seed/EMP012/200',
    status: EmployeeStatus.Active,
    email: 'f.aliyu@rugipo.edu.ng',
    phone: '0801-234-5612',
  },
  {
    id: 'EMP013',
    name: 'Mr. Kolawole Ojo',
    title: 'Mr.',
    rank: 'Technologist',
    department: 'Computer Science',
    avatarUrl: 'https://picsum.photos/seed/EMP013/200',
    status: EmployeeStatus.Retired,
    email: 'k.ojo@rugipo.edu.ng',
    phone: '0801-234-5613',
  },
];

export const PAYROLLS: Payroll[] = [
  { id: 'PAY001', employeeId: 'EMP001', month: 'July', year: 2024, baseSalary: 450000, allowances: 50000, deductions: 25000, netSalary: 475000, status: 'Paid' },
  { id: 'PAY002', employeeId: 'EMP002', month: 'July', year: 2024, baseSalary: 400000, allowances: 45000, deductions: 22000, netSalary: 423000, status: 'Paid' },
  { id: 'PAY003', employeeId: 'EMP003', month: 'July', year: 2024, baseSalary: 350000, allowances: 40000, deductions: 18000, netSalary: 372000, status: 'Paid' },
  { id: 'PAY004', employeeId: 'EMP004', month: 'July', year: 2024, baseSalary: 280000, allowances: 30000, deductions: 15000, netSalary: 295000, status: 'Paid' },
  { id: 'PAY005', employeeId: 'EMP005', month: 'July', year: 2024, baseSalary: 250000, allowances: 25000, deductions: 12000, netSalary: 263000, status: 'Pending' },
  { id: 'PAY006', employeeId: 'EMP006', month: 'July', year: 2024, baseSalary: 220000, allowances: 20000, deductions: 10000, netSalary: 230000, status: 'Paid' },
  { id: 'PAY007', employeeId: 'EMP009', month: 'July', year: 2024, baseSalary: 350000, allowances: 40000, deductions: 18000, netSalary: 372000, status: 'Paid' },
   { id: 'PAY008', employeeId: 'EMP001', month: 'June', year: 2024, baseSalary: 450000, allowances: 50000, deductions: 25000, netSalary: 475000, status: 'Paid' },
  { id: 'PAY009', employeeId: 'EMP002', month: 'June', year: 2024, baseSalary: 400000, allowances: 45000, deductions: 22000, netSalary: 423000, status: 'Paid' },
];

export const RECORDS: AcademicRecord[] = [
  { id: 'REC001', employeeId: 'EMP001', type: RecordType.Publication, title: 'Journal of Advanced Computing', date: '2024-05-20', description: 'Published a paper on "The Impact of AI in Modern Web Development".' },
  { id: 'REC002', employeeId: 'EMP003', type: RecordType.CourseTaught, title: 'CSC 422: Advanced Database Systems', date: '2024-02-01', description: 'Lead lecturer for the HND II final year course.' },
  { id: 'REC003', employeeId: 'EMP009', type: RecordType.Conference, title: 'ASUP National Conference 2024', date: '2024-06-15', description: 'Presented a keynote on "Securing IoT Devices in an Academic Environment".' },
  { id: 'REC004', employeeId: 'EMP002', type: RecordType.Supervision, title: 'HND Project Supervision', date: '2024-07-30', description: 'Supervised 5 final year students on various software development projects.' },
  { id: 'REC005', employeeId: 'EMP011', type: RecordType.AdminRole, title: 'Departmental Examination Officer', date: '2023-08-01', description: 'Appointed as the coordinator for all departmental examinations.' },
  { id: 'REC006', employeeId: 'EMP004', type: RecordType.Workshop, title: 'TETFund Workshop on Grant Writing', date: '2024-04-10', description: 'Attended a 3-day workshop sponsored by TETFund.' },
   { id: 'REC007', employeeId: 'EMP001', type: RecordType.CourseTaught, title: 'COM 111: Introduction to Computing', date: '2024-02-01', description: 'Lecturer for the ND I entry level course.' },
];

export const MESSAGES: DirectMessage[] = [
    {
        id: 'CONVO001',
        employeeId: 'EMP001',
        messages: [
            { sender: 'admin', content: 'Hi Mrs. Akinbohun, could you please prepare the agenda for the upcoming department meeting?', timestamp: '10:30 AM' },
            { sender: 'employee', content: 'Of course. I will have it ready by the end of the day.', timestamp: '10:32 AM' },
            { sender: 'admin', content: 'Thank you, I appreciate it.', timestamp: '10:33 AM' },
        ]
    },
    {
        id: 'CONVO002',
        employeeId: 'EMP003',
        messages: [
            { sender: 'admin', content: 'Engr. Owa, a reminder about the project submissions deadline tomorrow.', timestamp: 'Yesterday' },
        ]
    },
    {
        id: 'CONVO003',
        employeeId: 'EMP005',
        messages: [
            { sender: 'employee', content: 'Just confirming my leave dates are from the 1st to the 15th.', timestamp: '2 days ago' },
            { sender: 'admin', content: 'Confirmed. Enjoy your time off!', timestamp: '2 days ago' },
        ]
    }
];

export const COURSES: Course[] = [
    // ND I
    { code: 'COM 111', title: 'Introduction to Computing', level: Level.ND1, creditUnits: 2 },
    { code: 'COM 112', title: 'Introduction to Programming (QBASIC)', level: Level.ND1, creditUnits: 3 },
    { code: 'COM 113', title: 'PC Hardware & Maintenance', level: Level.ND1, creditUnits: 3 },
    // ND II
    { code: 'COM 211', title: 'Object Oriented Programming (Java)', level: Level.ND2, creditUnits: 3 },
    { code: 'COM 212', title: 'Database Design I', level: Level.ND2, creditUnits: 3 },
    { code: 'COM 215', title: 'Web Technology', level: Level.ND2, creditUnits: 3 },
    // HND I
    { code: 'COM 311', title: 'Data Structures & Algorithms', level: Level.HND1, creditUnits: 3 },
    { code: 'COM 312', title: 'Operating Systems', level: Level.HND1, creditUnits: 3 },
    { code: 'COM 314', title: 'Computer Networks', level: Level.HND1, creditUnits: 3 },
    // HND II
    { code: 'COM 411', title: 'Artificial Intelligence', level: Level.HND2, creditUnits: 3 },
    { code: 'COM 412', title: 'Project Management', level: Level.HND2, creditUnits: 2 },
    { code: 'COM 422', title: 'Advanced Database Systems', level: Level.HND2, creditUnits: 3 },
    { code: 'COM 425', title: 'Compiler Construction', level: Level.HND2, creditUnits: 3 },
];

export const COURSE_ALLOCATIONS: CourseAllocation[] = [
    { id: 'ALLOC001', courseCode: 'COM 111', employeeId: 'EMP001' },
    { id: 'ALLOC002', courseCode: 'COM 112', employeeId: 'EMP006' },
    { id: 'ALLOC003', courseCode: 'COM 113', employeeId: 'EMP007' },
    { id: 'ALLOC004', courseCode: 'COM 211', employeeId: 'EMP004' },
    { id: 'ALLOC005', courseCode: 'COM 212', employeeId: 'EMP002' },
    { id: 'ALLOC006', courseCode: 'COM 215', employeeId: 'EMP009' },
    { id: 'ALLOC007', courseCode: 'COM 311', employeeId: 'EMP009' },
    { id: 'ALLOC008', courseCode: 'COM 312', employeeId: 'EMP011' },
    { id: 'ALLOC009', courseCode: 'COM 314', employeeId: 'EMP003' },
    { id: 'ALLOC010', courseCode: 'COM 411', employeeId: 'EMP001' },
    { id: 'ALLOC011', courseCode: 'COM 412', employeeId: 'EMP002' },
    { id: 'ALLOC012', courseCode: 'COM 422', employeeId: 'EMP003' },
    { id: 'ALLOC013', courseCode: 'COM 425', employeeId: null }, // Unassigned
];

const today = new Date();
const formatDate = (date: Date) => date.toISOString().split('T')[0];

export const ATTENDANCE_RECORDS: AttendanceRecord[] = [
    {
        id: 'ATT001',
        employeeId: 'EMP001',
        courseCode: 'COM 111',
        date: formatDate(today),
        time: '10:00 AM - 12:00 PM',
        status: AttendanceStatus.Present,
        remarks: 'Lecture held as scheduled.'
    },
    {
        id: 'ATT002',
        employeeId: 'EMP004',
        courseCode: 'COM 211',
        date: formatDate(today),
        time: '08:00 AM - 10:00 AM',
        status: AttendanceStatus.Present,
        remarks: 'Combined class with part-time students.'
    },
    {
        id: 'ATT003',
        employeeId: 'EMP009',
        courseCode: 'COM 215',
        date: formatDate(today),
        time: '12:00 PM - 02:00 PM',
        status: AttendanceStatus.Absent,
        remarks: 'Cancelled due to official engagement.'
    },
    {
        id: 'ATT004',
        employeeId: 'EMP003',
        courseCode: 'COM 314',
        date: formatDate(today),
        time: '02:00 PM - 04:00 PM',
        status: AttendanceStatus.Present,
        remarks: 'Practical session conducted in Lab 2.'
    },
    {
        id: 'ATT005',
        employeeId: 'EMP002',
        courseCode: 'COM 212',
        date: new Date(today.setDate(today.getDate() - 1)).toISOString().split('T')[0],
        time: '10:00 AM - 12:00 PM',
        status: AttendanceStatus.Present,
        remarks: 'Test was conducted.'
    }
];