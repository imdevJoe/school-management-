export type UserRole = 'admin' | 'accountant' | 'teacher' | 'receptionist';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  assignedClasses?: string[];
  assignedSubjects?: { classId: string; subject: string }[];
}

export interface SchoolProfile {
  name: string;
  logo: string;
  academicTerm: string;
  address: string;
}

export interface Student {
  id: string;
  studentId: string;
  fullName: string;
  dateOfBirth: string;
  gender: 'Male' | 'Female';
  classId: string;
  className: string;
  guardianName: string;
  guardianPhone: string;
  address: string;
  status: 'Active' | 'Inactive';
}

export interface Staff {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: 'Active' | 'Inactive';
  assignedClass?: string;
  assignedSubject?: string;
}

export interface ClassInfo {
  id: string;
  name: string;
  teacherId?: string;
  teacherName?: string;
  totalStudents: number;
  fees: number;
  subjects: string[];
}

export interface AttendanceRecord {
  studentId: string;
  studentName: string;
  date: string;
  status: 'Present' | 'Absent';
}

export interface FeePayment {
  id: string;
  studentId: string;
  studentName: string;
  className: string;
  totalFees: number;
  amountPaid: number;
  balance: number;
  paymentDate: string;
  paymentMethod: string;
  receiptNumber: string;
  locked: boolean;
}

export interface NavItem {
  title: string;
  href: string;
  icon: string;
  roles: UserRole[];
}
