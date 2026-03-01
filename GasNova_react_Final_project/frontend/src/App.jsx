import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import AdminLogin from './pages/AdminLogin';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Profile from './pages/Profile';
import BookCylinder from './pages/BookCylinder';
import BookingStatus from './pages/BookingStatus';
import History from './pages/History';
import Complaint from './pages/Complaint';
import Distributor from './pages/Distributor';
import Address from './pages/Address';

import UserManagement from './pages/UserManagement';
import ProductManagement from './pages/ProductManagement';
import DistributorManagement from './pages/DistributorManagement';
import ComplaintManagement from './pages/ComplaintManagement';

// Placeholder Pages (To be implemented or default)
const Home = () => <Navigate to="/login" replace />;

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin-login" element={<AdminLogin />} />

          {/* User Protected Routes */}
          <Route element={<ProtectedRoute role="user" />}>
            <Route path="/dashboard" element={<UserDashboard />} />
            <Route path="/book-cylinder" element={<BookCylinder />} />
            <Route path="/history" element={<History />} />
            <Route path="/track-booking" element={<BookingStatus />} />
            <Route path="/complaint" element={<Complaint />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/addresses" element={<Address />} />
            <Route path="/distributors" element={<Distributor />} />
          </Route>

          {/* Admin Protected Routes */}
          <Route element={<ProtectedRoute role="admin" />}>
            <Route path="/admin-dashboard" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<UserManagement />} />
            <Route path="/admin/products" element={<ProductManagement />} />
            <Route path="/admin/distributors" element={<DistributorManagement />} />
            <Route path="/admin/complaints" element={<ComplaintManagement />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;

