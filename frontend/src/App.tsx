import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import Login from "@/pages/Login";
import Dashboard from "@/pages/dashboards/Dashboard";
import StudentList from "@/pages/students/StudentList";
import AddStudent from "@/pages/students/AddStudent";
import StaffList from "@/pages/staff/StaffList";
import ClassList from "@/pages/classes/ClassList";
import AttendancePage from "@/pages/attendance/AttendancePage";
import FeesPage from "@/pages/fees/FeesPage";
import RecordPayment from "@/pages/fees/RecordPayment";
import ReceiptView from "@/pages/fees/ReceiptView";
import ReportsPage from "@/pages/reports/ReportsPage";
import SettingsPage from "@/pages/settings/SettingsPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<Navigate to="/dashboard" replace />} />

            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />

            <Route path="/students" element={<ProtectedRoute allowedRoles={['admin', 'accountant', 'receptionist']}><StudentList /></ProtectedRoute>} />
            <Route path="/students/add" element={<ProtectedRoute allowedRoles={['admin', 'receptionist']}><AddStudent /></ProtectedRoute>} />

            <Route path="/my-students" element={<ProtectedRoute allowedRoles={['teacher']}><StudentList /></ProtectedRoute>} />

            <Route path="/staff" element={<ProtectedRoute allowedRoles={['admin']}><StaffList /></ProtectedRoute>} />

            <Route path="/classes" element={<ProtectedRoute allowedRoles={['admin']}><ClassList /></ProtectedRoute>} />

            <Route path="/attendance" element={<ProtectedRoute allowedRoles={['admin', 'teacher']}><AttendancePage /></ProtectedRoute>} />

            <Route path="/fees" element={<ProtectedRoute allowedRoles={['admin', 'accountant']}><FeesPage /></ProtectedRoute>} />
            <Route path="/fees/record" element={<ProtectedRoute allowedRoles={['accountant', 'admin']}><RecordPayment /></ProtectedRoute>} />
            <Route path="/fees/receipt/:id" element={<ProtectedRoute allowedRoles={['admin', 'accountant']}><ReceiptView /></ProtectedRoute>} />

            <Route path="/payments" element={<ProtectedRoute allowedRoles={['accountant']}><FeesPage /></ProtectedRoute>} />

            <Route path="/reports" element={<ProtectedRoute allowedRoles={['admin', 'accountant', 'teacher']}><ReportsPage /></ProtectedRoute>} />

            <Route path="/settings" element={<ProtectedRoute allowedRoles={['admin']}><SettingsPage /></ProtectedRoute>} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
