import { LucideIcon, LayoutDashboard, Users, UserCog, School, ClipboardCheck, DollarSign, BarChart3, Settings, BookOpen, FileText, Receipt } from 'lucide-react';
import { UserRole } from './types';

export interface SidebarNavItem {
  title: string;
  href: string;
  icon: LucideIcon;
  roles: UserRole[];
}

export const sidebarNavItems: SidebarNavItem[] = [
  { title: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, roles: ['admin', 'accountant', 'teacher', 'receptionist'] },
  { title: 'Students', href: '/students', icon: Users, roles: ['admin', 'accountant', 'receptionist'] },
  { title: 'My Students', href: '/my-students', icon: Users, roles: ['teacher'] },
  { title: 'Staff', href: '/staff', icon: UserCog, roles: ['admin'] },
  { title: 'Classes', href: '/classes', icon: School, roles: ['admin'] },
  { title: 'Attendance', href: '/attendance', icon: ClipboardCheck, roles: ['admin', 'teacher'] },
  { title: 'Fees', href: '/fees', icon: DollarSign, roles: ['admin', 'accountant'] },
  { title: 'Payments', href: '/payments', icon: Receipt, roles: ['accountant'] },
  { title: 'Reports', href: '/reports', icon: BarChart3, roles: ['admin', 'accountant', 'teacher'] },
  { title: 'Settings', href: '/settings', icon: Settings, roles: ['admin'] },
];

export function getNavItemsForRole(role: UserRole): SidebarNavItem[] {
  return sidebarNavItems.filter(item => item.roles.includes(role));
}
