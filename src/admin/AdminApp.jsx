import { Navigate, Route, Routes } from 'react-router-dom';
import { AdminLayout } from './components/AdminLayout';
import { AdminProvider, useAdminData } from './context/AdminContext';
import { AdminBookingCreate } from './pages/AdminBookingCreate';
import { AdminBookingDetails } from './pages/AdminBookingDetails';
import { AdminBookings } from './pages/AdminBookings';
import { AdminCollegeForm } from './pages/AdminCollegeForm';
import { AdminColleges } from './pages/AdminColleges';
import { AdminDashboard } from './pages/AdminDashboard';
import { AdminEnquiries } from './pages/AdminEnquiries';
import { AdminEnquiryDetails } from './pages/AdminEnquiryDetails';
import { AdminLogin } from './pages/AdminLogin';
import { AdminSettings } from './pages/AdminSettings';

function AdminRoutesGate() {
  const { isAuthenticated } = useAdminData();

  if (!isAuthenticated) {
    return <AdminLogin />;
  }

  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="bookings" element={<AdminBookings />} />
        <Route path="bookings/new" element={<AdminBookingCreate />} />
        <Route path="bookings/:id" element={<AdminBookingDetails />} />
        <Route path="enquiries" element={<AdminEnquiries />} />
        <Route path="enquiries/:id" element={<AdminEnquiryDetails />} />
        <Route path="colleges" element={<AdminColleges />} />
        <Route path="colleges/new" element={<AdminCollegeForm />} />
        <Route path="colleges/:id/edit" element={<AdminCollegeForm />} />
        <Route path="settings" element={<AdminSettings />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Route>
    </Routes>
  );
}

export function AdminApp() {
  return (
    <AdminProvider>
      <AdminRoutesGate />
    </AdminProvider>
  );
}
