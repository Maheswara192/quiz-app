import { useState, useRef, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { getStudents } from '../data/studentsData'
import './Dashboard.css'

const GRADES = [
    'Kindergarten',
    'Grade 1',
    'Grade 2',
    'Grade 3',
    'Grade 4',
    'Grade 5',
    'Grade 6',
    'Grade 7',
    'Grade 8',
    'Grade 9',
    'Grade 10',
]

// All possible subject columns across the app
const ALL_SUBJECTS = ['Telugu', 'Hindi', 'English', 'EVS', 'Maths', 'N.S', 'P.S', 'Science', 'Social']

// Subjects available per grade group
const GRADE_SUBJECTS = {
    'Kindergarten': ['Telugu', 'Hindi', 'English', 'EVS', 'Maths'],
    'Grade 1': ['Telugu', 'Hindi', 'English', 'EVS', 'Maths'],
    'Grade 2': ['Telugu', 'Hindi', 'English', 'EVS', 'Maths'],
    'Grade 3': ['Telugu', 'Hindi', 'English', 'EVS', 'Maths'],
    'Grade 4': ['Telugu', 'Hindi', 'English', 'EVS', 'Maths'],
    'Grade 5': ['Telugu', 'Hindi', 'English', 'EVS', 'Maths'],
    'Grade 6': ['Telugu', 'Hindi', 'English', 'Maths', 'Science', 'Social'],
    'Grade 7': ['Telugu', 'Hindi', 'English', 'Maths', 'Science', 'Social'],
    'Grade 8': ['Telugu', 'Hindi', 'English', 'Maths', 'N.S', 'P.S', 'Social'],
    'Grade 9': ['Telugu', 'Hindi', 'English', 'Maths', 'N.S', 'P.S', 'Social'],
    'Grade 10': ['Telugu', 'Hindi', 'English', 'Maths', 'N.S', 'P.S', 'Social'],
}

// ── Student Roster Dropdown ───────────────────────────────────────────────────
function StudentDropdown({ grade }) {
    const students = getStudents(grade)
    const [open, setOpen] = useState(false)
    const ref = useRef(null)

    // Close when clicking outside
    useEffect(() => {
        const handler = (e) => {
            if (ref.current && !ref.current.contains(e.target)) setOpen(false)
        }
        document.addEventListener('mousedown', handler)
        return () => document.removeEventListener('mousedown', handler)
    }, [])

    if (students.length === 0) return null

    return (
        <div className="student-dropdown" ref={ref}>
            <button
                className={`student-toggle ${open ? 'student-toggle--open' : ''}`}
                onClick={() => setOpen((v) => !v)}
                title={`View students – ${grade}`}
            >
                👥 {students.length}
                <span className="student-toggle-arrow">{open ? '▲' : '▼'}</span>
            </button>

            {open && (
                <div className="student-panel">
                    <div className="student-panel-header">
                        <span className="student-panel-title">{grade} — Students</span>
                        <span className="student-panel-count">{students.length} students</span>
                    </div>
                    <ul className="student-list">
                        {students.map((s) => (
                            <li key={s.rollNo} className="student-item">
                                <span className="student-roll">{s.rollNo}</span>
                                <span className="student-name">{s.name}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    )
}

// ── Dashboard ─────────────────────────────────────────────────────────────────
function Dashboard() {
    const navigate = useNavigate()

    const handleJoinQuiz = (grade, subject) => {
        navigate(`/chapters/${encodeURIComponent(grade)}/${encodeURIComponent(subject)}`)
    }

    return (
        <div className="dashboard-wrapper">
            <div className="view-toggle">
                <span className="view-tab view-tab--active">Grade-Wise</span>
                <Link to="/subjects" className="view-tab">Subject-Wise</Link>
                <Link to="/teachers" className="view-tab">Teacher-Wise</Link>
            </div>
            <div className="dashboard-header">
                <h1>Smart Board</h1>
                <p>Select a subject to join the quiz for your class</p>
            </div>
            <div className="table-container">
                <table className="quiz-table">
                    <thead>
                        <tr>
                            <th className="grade-header">Grades</th>
                            {ALL_SUBJECTS.map((subject) => (
                                <th key={subject} className="subject-header">
                                    {subject}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {GRADES.map((grade) => {
                            const availableSubjects = GRADE_SUBJECTS[grade] || []
                            return (
                                <tr key={grade}>
                                    <td className="grade-cell">
                                        <div className="grade-cell-inner">
                                            <span className="grade-name">{grade}</span>
                                            <StudentDropdown grade={grade} />
                                        </div>
                                    </td>
                                    {ALL_SUBJECTS.map((subject) => {
                                        const isAvailable = availableSubjects.includes(subject)
                                        return (
                                            <td
                                                key={subject}
                                                className={`btn-cell ${isAvailable ? '' : 'btn-cell--na'}`}
                                            >
                                                {isAvailable ? (
                                                    <button
                                                        className="join-btn"
                                                        onClick={() => handleJoinQuiz(grade, subject)}
                                                    >
                                                        Open
                                                    </button>
                                                ) : (
                                                    <span className="na-label">—</span>
                                                )}
                                            </td>
                                        )
                                    })}
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default Dashboard
