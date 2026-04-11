import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import JobsPage from './pages/JobsPage';
import ApplicationsPage from './pages/ApplicationsPage';
import WorkHoursPage from './pages/WorkHoursPage';
import FeedbackPage from './pages/FeedbackPage';

const DashboardLayout = ({ children, title }) => {
  return (
    <div className="flex min-h-screen bg-[#0a1128] relative">
      {/* Global Background Effects */}
      <div className="mesh-bg"></div>
      <div className="noise-overlay"></div>
      
      <Sidebar />
      <div className="flex-1 md:ml-[260px] flex flex-col relative z-10">
        <Navbar title={title} />
        <main className="flex-1 p-5 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route path="/dashboard" element={
          <ProtectedRoute><DashboardLayout title="Dashboard"><DashboardPage /></DashboardLayout></ProtectedRoute>
        } />
        <Route path="/jobs" element={
          <ProtectedRoute><DashboardLayout title="Job Listings"><JobsPage /></DashboardLayout></ProtectedRoute>
        } />
        <Route path="/applications" element={
          <ProtectedRoute><DashboardLayout title="Applications"><ApplicationsPage /></DashboardLayout></ProtectedRoute>
        } />
        <Route path="/workhours" element={
          <ProtectedRoute><DashboardLayout title="Work Hours"><WorkHoursPage /></DashboardLayout></ProtectedRoute>
        } />
        <Route path="/feedback" element={
          <ProtectedRoute><DashboardLayout title="Feedback"><FeedbackPage /></DashboardLayout></ProtectedRoute>
        } />

        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
