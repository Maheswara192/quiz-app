import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useContext } from 'react'
import Header from './components/Header'
import Dashboard from './pages/Dashboard'
import SubjectDashboard from './pages/SubjectDashboard'
import TeacherDashboard from './pages/TeacherDashboard'
import ChapterSelect from './pages/ChapterSelect'
import QuizSetup from './pages/QuizSetup'
import LessonTips from './pages/LessonTips'
import Admissions from './pages/Admissions'
import TimeTable from './pages/TimeTable'
import Attendance from './pages/Attendance'
import Login from './pages/Login'
import ManageUsers from './pages/ManageUsers'
import { AuthProvider, AuthContext } from './context/AuthContext'
import './App.css'

const ProtectedRoute = ({ children, role }) => {
    const { user, loading } = useContext(AuthContext);
    if (loading) return <div style={{ padding: '3rem', textAlign: 'center', fontSize: '1.2rem', color: '#1a237e' }}>⏳ Verifying session...</div>;
    if (!user) return <Navigate to="/login" replace />;
    
    // Role Authorization Guard
    if (role && user.role !== role) {
        return <div style={{ padding: '5rem', textAlign: 'center', color: '#ef4444' }}>
            <h2>🚫 Access Denied</h2>
            <p style={{ marginTop: '0.5rem', color: '#64748b' }}>You do not have permission to view this page.</p>
        </div>;
    }
    return children;
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/subjects" element={<ProtectedRoute><SubjectDashboard /></ProtectedRoute>} />
          <Route path="/teachers" element={<ProtectedRoute><TeacherDashboard /></ProtectedRoute>} />
          <Route path="/admissions" element={<ProtectedRoute><Admissions /></ProtectedRoute>} />
          <Route path="/attendance" element={<ProtectedRoute><Attendance /></ProtectedRoute>} />
          <Route path="/timetable" element={<ProtectedRoute><TimeTable /></ProtectedRoute>} />
          <Route path="/manage-users" element={<ProtectedRoute role="Admin"><ManageUsers /></ProtectedRoute>} />
          <Route path="/chapters/:grade/:subject" element={<ProtectedRoute><ChapterSelect /></ProtectedRoute>} />
          <Route path="/quiz-setup/:grade/:subject/:chapter" element={<ProtectedRoute><QuizSetup /></ProtectedRoute>} />
          <Route path="/lesson/:grade/:subject/:chapter" element={<ProtectedRoute><LessonTips /></ProtectedRoute>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App;
