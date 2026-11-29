import { Link, NavLink, Route, Routes, useNavigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Jobs from './pages/Jobs';
import JobDetail from './pages/JobDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import MyApplications from './pages/MyApplications';
import PostJob from './pages/PostJob';
import MyJobs from './pages/MyJobs';
import Applicants from './pages/Applicants';

export default function App() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="container">
      <nav className="navbar">
        <Link className="brand" to="/">
          <img src="/logo-icon.png" alt="HireNest logo" className="nav-logo-icon" />
          <span>HireNest</span>
        </Link>
        <div className="nav-links">
          {/* Active link ka rang hover jaisa safed: NavLink khud active class deta hai */}
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-active' : '')}>Home</NavLink>
          <NavLink to="/jobs" className={({ isActive }) => (isActive ? 'nav-active' : '')}>Jobs</NavLink>
          {user?.role === 'seeker' && <NavLink to="/my-applications" className={({ isActive }) => (isActive ? 'nav-active' : '')}>My Applications</NavLink>}
          {user?.role === 'employer' && <NavLink to="/my-jobs" className={({ isActive }) => (isActive ? 'nav-active' : '')}>My Jobs</NavLink>}
          {user?.role === 'employer' && <NavLink to="/post-job" className={({ isActive }) => (isActive ? 'nav-active' : '')}>Post Job</NavLink>}
          {!user && <><NavLink to="/login" className={({ isActive }) => (isActive ? 'nav-active' : '')}>Login</NavLink><NavLink to="/register" className={({ isActive }) => (isActive ? 'nav-active' : '')}>Register</NavLink></>}
          {user && (
            <>
              <span className="user-chip">{user.name} • {user.role === 'seeker' ? 'Seeker' : 'Employer'}</span>
              <button onClick={() => { logout(); navigate('/'); }}>
                Logout
              </button>
            </>
          )}
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/jobs/:id" element={<JobDetail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
        <Route path="/my-applications" element={<ProtectedRoute role="seeker"><MyApplications /></ProtectedRoute>} />
        <Route path="/my-jobs" element={<ProtectedRoute role="employer"><MyJobs /></ProtectedRoute>} />
        <Route path="/post-job" element={<ProtectedRoute role="employer"><PostJob /></ProtectedRoute>} />
        <Route path="/post-job/:id" element={<ProtectedRoute role="employer"><PostJob /></ProtectedRoute>} />
        <Route path="/applicants/:jobId" element={<ProtectedRoute role="employer"><Applicants /></ProtectedRoute>} />
      </Routes>
    </div>
  );
}
