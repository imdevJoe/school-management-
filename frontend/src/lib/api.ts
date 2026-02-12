import { mockStudents, mockStaff, mockClasses, mockPayments, mockMonthlyFees, mockAttendanceTrend } from './mock-data';
import { Student, Staff, ClassInfo, FeePayment } from './types';

// Simulated API delay
const delay = (ms = 500) => new Promise(r => setTimeout(r, ms));

export const api = {
  // Students
  async getStudents(classFilter?: string): Promise<Student[]> {
    await delay();
    if (classFilter) return mockStudents.filter(s => s.classId === classFilter);
    return mockStudents;
  },

  async getStudent(id: string): Promise<Student | undefined> {
    await delay();
    return mockStudents.find(s => s.id === id);
  },

  // Staff
  async getStaff(): Promise<Staff[]> {
    await delay();
    return mockStaff;
  },

  // Classes
  async getClasses(): Promise<ClassInfo[]> {
    await delay();
    return mockClasses;
  },

  // Fees
  async getPayments(): Promise<FeePayment[]> {
    await delay();
    return mockPayments;
  },

  async getStudentPayment(studentId: string): Promise<FeePayment | undefined> {
    await delay();
    return mockPayments.find(p => p.studentId === studentId);
  },

  // Charts
  async getMonthlyFees() {
    await delay(300);
    return mockMonthlyFees;
  },

  async getAttendanceTrend() {
    await delay(300);
    return mockAttendanceTrend;
  },

  // Dashboard stats
  async getAdminStats() {
    await delay(300);
    return {
      totalStudents: mockStudents.length,
      totalStaff: mockStaff.length,
      feesCollected: mockPayments.reduce((sum, p) => sum + p.amountPaid, 0),
      outstandingFees: mockPayments.reduce((sum, p) => sum + p.balance, 0),
      attendanceToday: { present: 6, absent: 2, total: 8 },
    };
  },

  async getAccountantStats() {
    await delay(300);
    const today = mockPayments.filter(p => p.paymentDate === '2025-10-05');
    return {
      feesToday: today.reduce((sum, p) => sum + p.amountPaid, 0),
      totalCollected: mockPayments.reduce((sum, p) => sum + p.amountPaid, 0),
      outstandingFees: mockPayments.reduce((sum, p) => sum + p.balance, 0),
      paymentsToday: today.length,
    };
  },

  async getTeacherStats(teacherId: string) {
    await delay(300);
    const assignedClasses = mockClasses.filter(c => c.teacherId === teacherId);
    const totalStudents = assignedClasses.reduce((sum, c) => c.totalStudents, 0);
    return {
      assignedClasses: assignedClasses.length,
      classNames: assignedClasses.map(c => c.name),
      totalStudents,
      attendanceMarked: true,
    };
  },
};
