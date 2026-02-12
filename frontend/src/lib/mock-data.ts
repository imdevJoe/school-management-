import { User, SchoolProfile, Student, Staff, ClassInfo, FeePayment, AttendanceRecord } from './types';

export const mockSchool: SchoolProfile = {
  name: 'Greenfield Academy',
  logo: '/placeholder.svg',
  academicTerm: '2025/2026 - First Term',
  address: '123 Education Lane, Lagos',
};

export const mockUsers: Record<string, User & { password: string }> = {
  'admin@school.com': {
    id: '1',
    name: 'James Okonkwo',
    email: 'admin@school.com',
    role: 'admin',
    password: 'admin123',
  },
  'accountant@school.com': {
    id: '2',
    name: 'Sarah Adeyemi',
    email: 'accountant@school.com',
    role: 'accountant',
    password: 'account123',
  },
  'teacher@school.com': {
    id: '3',
    name: 'Michael Eze',
    email: 'teacher@school.com',
    role: 'teacher',
    password: 'teacher123',
    assignedClasses: ['cls-1', 'cls-2'],
    assignedSubjects: [
      { classId: 'cls-1', subject: 'Mathematics' },
      { classId: 'cls-2', subject: 'English' },
    ],
  },
};

export const mockStudents: Student[] = [
  { id: '1', studentId: 'STU-001', fullName: 'Adaeze Nwosu', dateOfBirth: '2012-03-15', gender: 'Female', classId: 'cls-1', className: 'JSS 1A', guardianName: 'Mr. Nwosu', guardianPhone: '08012345678', address: '10 Main St', status: 'Active' },
  { id: '2', studentId: 'STU-002', fullName: 'Emeka Obi', dateOfBirth: '2011-07-22', gender: 'Male', classId: 'cls-1', className: 'JSS 1A', guardianName: 'Mrs. Obi', guardianPhone: '08023456789', address: '22 Park Ave', status: 'Active' },
  { id: '3', studentId: 'STU-003', fullName: 'Fatima Bello', dateOfBirth: '2012-01-10', gender: 'Female', classId: 'cls-2', className: 'JSS 1B', guardianName: 'Mr. Bello', guardianPhone: '08034567890', address: '5 River Rd', status: 'Active' },
  { id: '4', studentId: 'STU-004', fullName: 'David Chukwu', dateOfBirth: '2011-11-03', gender: 'Male', classId: 'cls-2', className: 'JSS 1B', guardianName: 'Mrs. Chukwu', guardianPhone: '08045678901', address: '8 School Ln', status: 'Active' },
  { id: '5', studentId: 'STU-005', fullName: 'Grace Afolabi', dateOfBirth: '2012-05-18', gender: 'Female', classId: 'cls-3', className: 'JSS 2A', guardianName: 'Mr. Afolabi', guardianPhone: '08056789012', address: '15 Oak St', status: 'Active' },
  { id: '6', studentId: 'STU-006', fullName: 'Ibrahim Musa', dateOfBirth: '2011-09-25', gender: 'Male', classId: 'cls-3', className: 'JSS 2A', guardianName: 'Mrs. Musa', guardianPhone: '08067890123', address: '30 Elm Rd', status: 'Inactive' },
  { id: '7', studentId: 'STU-007', fullName: 'Blessing Okoro', dateOfBirth: '2012-02-14', gender: 'Female', classId: 'cls-4', className: 'JSS 2B', guardianName: 'Mr. Okoro', guardianPhone: '08078901234', address: '42 Pine St', status: 'Active' },
  { id: '8', studentId: 'STU-008', fullName: 'Chinedu Agu', dateOfBirth: '2011-06-30', gender: 'Male', classId: 'cls-4', className: 'JSS 2B', guardianName: 'Mrs. Agu', guardianPhone: '08089012345', address: '18 Cedar Ave', status: 'Active' },
];

export const mockStaff: Staff[] = [
  { id: '1', name: 'James Okonkwo', email: 'admin@school.com', role: 'admin', status: 'Active' },
  { id: '2', name: 'Sarah Adeyemi', email: 'accountant@school.com', role: 'accountant', status: 'Active' },
  { id: '3', name: 'Michael Eze', email: 'teacher@school.com', role: 'teacher', status: 'Active', assignedClass: 'JSS 1A', assignedSubject: 'Mathematics' },
  { id: '4', name: 'Ngozi Ike', email: 'ngozi@school.com', role: 'teacher', status: 'Active', assignedClass: 'JSS 1B', assignedSubject: 'English' },
  { id: '5', name: 'Amina Yusuf', email: 'amina@school.com', role: 'receptionist', status: 'Active' },
];

export const mockClasses: ClassInfo[] = [
  { id: 'cls-1', name: 'JSS 1A', teacherId: '3', teacherName: 'Michael Eze', totalStudents: 2, fees: 75000, subjects: ['Mathematics', 'English', 'Science', 'Social Studies'] },
  { id: 'cls-2', name: 'JSS 1B', teacherId: '4', teacherName: 'Ngozi Ike', totalStudents: 2, fees: 75000, subjects: ['Mathematics', 'English', 'Science', 'Social Studies'] },
  { id: 'cls-3', name: 'JSS 2A', teacherId: '3', teacherName: 'Michael Eze', totalStudents: 2, fees: 80000, subjects: ['Mathematics', 'English', 'Science', 'History'] },
  { id: 'cls-4', name: 'JSS 2B', teacherId: '4', teacherName: 'Ngozi Ike', totalStudents: 2, fees: 80000, subjects: ['Mathematics', 'English', 'Science', 'History'] },
];

export const mockPayments: FeePayment[] = [
  { id: 'pay-1', studentId: '1', studentName: 'Adaeze Nwosu', className: 'JSS 1A', totalFees: 75000, amountPaid: 75000, balance: 0, paymentDate: '2025-09-15', paymentMethod: 'Bank Transfer', receiptNumber: 'RCT-001', locked: true },
  { id: 'pay-2', studentId: '2', studentName: 'Emeka Obi', className: 'JSS 1A', totalFees: 75000, amountPaid: 50000, balance: 25000, paymentDate: '2025-09-20', paymentMethod: 'Cash', receiptNumber: 'RCT-002', locked: true },
  { id: 'pay-3', studentId: '3', studentName: 'Fatima Bello', className: 'JSS 1B', totalFees: 75000, amountPaid: 75000, balance: 0, paymentDate: '2025-10-01', paymentMethod: 'POS', receiptNumber: 'RCT-003', locked: true },
  { id: 'pay-4', studentId: '5', studentName: 'Grace Afolabi', className: 'JSS 2A', totalFees: 80000, amountPaid: 40000, balance: 40000, paymentDate: '2025-10-05', paymentMethod: 'Bank Transfer', receiptNumber: 'RCT-004', locked: true },
];

export const mockMonthlyFees = [
  { month: 'Jul', collected: 120000 },
  { month: 'Aug', collected: 250000 },
  { month: 'Sep', collected: 380000 },
  { month: 'Oct', collected: 200000 },
  { month: 'Nov', collected: 150000 },
  { month: 'Dec', collected: 90000 },
];

export const mockAttendanceTrend = [
  { date: 'Mon', present: 85, absent: 15 },
  { date: 'Tue', present: 90, absent: 10 },
  { date: 'Wed', present: 88, absent: 12 },
  { date: 'Thu', present: 92, absent: 8 },
  { date: 'Fri', present: 78, absent: 22 },
];
