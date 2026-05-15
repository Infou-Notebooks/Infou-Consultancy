import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useAuthStore } from './stores/authStore';
import { AuthGuard } from './components/AuthGuard';
import LoginPage from './pages/LoginPage';
import LandingPage from './pages/LandingPage';
import ServicesPage from './pages/ServicesPage';
import AboutPage from './pages/AboutPage';
import BlogPage from './pages/BlogPage';
import DashboardPage from './pages/DashboardPage';
import AdminPage from './pages/AdminPage';
import SuperAdminPage from './pages/SuperAdminPage';
import UnauthorizedPage from './pages/UnauthorizedPage';
import NotificationsPage from './pages/NotificationsPage';
import EnrollCustomerPage from './pages/EnrollCustomerPage';
import CreateSchemePage from './pages/CreateSchemePage';
import ManageEnrollmentPage from './pages/ManageEnrollmentPage';
import CustomerEnrollmentDetailPage from './pages/CustomerEnrollmentDetailPage';

const queryClient = new QueryClient();

function App() {
  const { isAuthenticated } = useAuthStore();

  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route
            path="/login"
            element={isAuthenticated ? <Navigate to="/dashboard" /> : <LoginPage />}
          />
          <Route path="/unauthorized" element={<UnauthorizedPage />} />

          {/* Protected routes - All authenticated users */}
          <Route
            path="/dashboard"
            element={
              <AuthGuard>
                <DashboardPage />
              </AuthGuard>
            }
          />
          <Route
            path="/notifications"
            element={
              <AuthGuard>
                <NotificationsPage />
              </AuthGuard>
            }
          />

          {/* Customer routes */}
          <Route
            path="/my-enrollments/:id"
            element={
              <AuthGuard requiredRoles={['customer']}>
                <CustomerEnrollmentDetailPage />
              </AuthGuard>
            }
          />

          {/* Admin routes */}
          <Route
            path="/admin"
            element={
              <AuthGuard requiredRoles={['admin', 'superadmin']}>
                <AdminPage />
              </AuthGuard>
            }
          />
          <Route
            path="/admin/enroll/:customerId"
            element={
              <AuthGuard requiredRoles={['admin', 'superadmin']}>
                <EnrollCustomerPage />
              </AuthGuard>
            }
          />
          <Route
            path="/admin/schemes/create"
            element={
              <AuthGuard requiredRoles={['admin', 'superadmin']}>
                <CreateSchemePage />
              </AuthGuard>
            }
          />
          <Route
            path="/admin/enrollments/:id"
            element={
              <AuthGuard requiredRoles={['admin', 'superadmin']}>
                <ManageEnrollmentPage />
              </AuthGuard>
            }
          />

          {/* Super Admin routes */}
          <Route
            path="/superadmin"
            element={
              <AuthGuard requiredRoles={['superadmin']}>
                <SuperAdminPage />
              </AuthGuard>
            }
          />

          {/* Catch all */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
