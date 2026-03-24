import { useNavigate, Link } from 'react-router-dom'
import CHAPTERS from '../data/chaptersData'
import './SubjectDashboard.css'
import './Dashboard.css'

// Map each subject to only the grades that have chapters for it
const SUBJECT_GRADES = Object.entries(CHAPTERS).map(([subject, gradeMap]) => ({
    subject,
    grades: Object.keys(gradeMap),
}))

// Nice display labels for subjects
const SUBJECT_LABELS = {
    Telugu: 'Telugu',
    Hindi: 'Hindi',
    English: 'English',
    EVS: 'EVS',
    Maths: 'Maths',
    'N.S': 'N.S (Natural Science)',
    'P.S': 'P.S (Physical Science)',
    Science: 'Science',
    Social: 'Social',
}

// Color palette per subject for visual distinction
const SUBJECT_COLORS = {
    Telugu: { bg: '#fff4e5', accent: '#e67e00', btn: '#e67e00', btnHover: '#bf6900' },
    Hindi: { bg: '#fce4ec', accent: '#c2185b', btn: '#c2185b', btnHover: '#a0154d' },
    English: { bg: '#e8eaf6', accent: '#3949ab', btn: '#3949ab', btnHover: '#2c3a8c' },
    EVS: { bg: '#e8f5e9', accent: '#2e7d32', btn: '#2e7d32', btnHover: '#1b5e20' },
    Maths: { bg: '#e3f2fd', accent: '#1565c0', btn: '#1565c0', btnHover: '#0d47a1' },
    'N.S': { bg: '#f3e5f5', accent: '#7b1fa2', btn: '#7b1fa2', btnHover: '#6a1790' },
    'P.S': { bg: '#fbe9e7', accent: '#bf360c', btn: '#bf360c', btnHover: '#a32e09' },
    Science: { bg: '#e0f7fa', accent: '#00838f', btn: '#00838f', btnHover: '#006978' },
    Social: { bg: '#fff8e1', accent: '#f57f17', btn: '#f57f17', btnHover: '#e65100' },
}

function SubjectDashboard() {
    const navigate = useNavigate()

    const handleOpen = (grade, subject) => {
        navigate(`/chapters/${encodeURIComponent(grade)}/${encodeURIComponent(subject)}`)
    }

    return (
        <div className="sd-wrapper">
            <div className="view-toggle">
                <Link to="/" className="view-tab">Grade-Wise</Link>
                <span className="view-tab view-tab--active">Subject-Wise</span>
                <Link to="/teachers" className="view-tab">Teacher-Wise</Link>
            </div>
            <div className="sd-header">
                <h1>Subject Hub</h1>
                <p>Choose a subject and pick a grade to open its lessons</p>
            </div>

            <div className="sd-grid">
                {SUBJECT_GRADES.map(({ subject, grades }) => {
                    const colors = SUBJECT_COLORS[subject] || SUBJECT_COLORS['Social']
                    return (
                        <div
                            className="sd-card"
                            key={subject}
                            style={{ '--card-bg': colors.bg, '--card-accent': colors.accent, '--btn-bg': colors.btn, '--btn-hover': colors.btnHover }}
                        >
                            <div className="sd-card-header">
                                <span className="sd-card-title">{SUBJECT_LABELS[subject] || subject}</span>
                                <span className="sd-grade-count">{grades.length} class{grades.length !== 1 ? 'es' : ''}</span>
                            </div>
                            <div className="sd-grade-buttons">
                                {grades.map((grade) => (
                                    <button
                                        key={grade}
                                        className="sd-grade-btn"
                                        onClick={() => handleOpen(grade, subject)}
                                    >
                                        {grade}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default SubjectDashboard
