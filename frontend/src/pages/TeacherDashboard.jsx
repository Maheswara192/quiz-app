import { useNavigate, Link } from 'react-router-dom'
import TEACHER_DATA from '../data/teacherData'
import './TeacherDashboard.css'
import './Dashboard.css'

// Same grade/subject axes as Screen 1
const ALL_GRADES = [
    'Kindergarten',
    'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5',
    'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10',
]

const ALL_SUBJECTS = ['Telugu', 'Hindi', 'English', 'EVS', 'Maths', 'N.S', 'P.S', 'Science', 'Social']

// Build a lookup: grade → subject → teacher name(s)
function buildLookup() {
    const map = {}
    TEACHER_DATA.forEach(({ name, assignments }) => {
        assignments.forEach(({ subject, grades }) => {
            grades.forEach((grade) => {
                if (!map[grade]) map[grade] = {}
                if (!map[grade][subject]) map[grade][subject] = []
                map[grade][subject].push(name)
            })
        })
    })
    return map
}

const LOOKUP = buildLookup()

// Colour palette for teacher name pills
const TEACHER_COLORS = {}
const PALETTE = [
    '#1a73e8', '#e67e00', '#c2185b', '#2e7d32', '#7b1fa2',
    '#bf360c', '#00838f', '#f57f17', '#0d47a1', '#4e342e',
    '#1b5e20', '#880e4f', '#283593',
]
TEACHER_DATA.forEach(({ name }, i) => {
    TEACHER_COLORS[name] = PALETTE[i % PALETTE.length]
})

function TeacherDashboard() {
    const navigate = useNavigate()

    return (
        <div className="td-wrapper">
            {/* View toggle */}
            <div className="view-toggle">
                <Link to="/" className="view-tab">Grade-Wise</Link>
                <Link to="/subjects" className="view-tab">Subject-Wise</Link>
                <span className="view-tab view-tab--active">Teacher-Wise</span>
            </div>

            {/* Header */}
            <div className="td-header">
                <h1>Teacher-Wise Assignments</h1>
                <p>Click a teacher name to open their lessons for that grade</p>
            </div>

            {/* Table — identical structure to Screen 1 */}
            <div className="table-container">
                <table className="quiz-table">
                    <thead>
                        <tr>
                            <th className="grade-header">Grades</th>
                            {ALL_SUBJECTS.map((sub) => (
                                <th key={sub} className="subject-header">{sub}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {ALL_GRADES.map((grade) => (
                            <tr key={grade}>
                                <td className="grade-cell">
                                    <span className="grade-name">{grade}</span>
                                </td>
                                {ALL_SUBJECTS.map((subject) => {
                                    const teachers = LOOKUP[grade]?.[subject] || []
                                    return (
                                        <td
                                            key={subject}
                                            className={`btn-cell ${teachers.length === 0 ? 'btn-cell--na' : ''}`}
                                        >
                                            {teachers.length > 0 ? (
                                                <div className="td-teacher-pills">
                                                    {teachers.map((t) => (
                                                        <button
                                                            key={t}
                                                            className="td-teacher-pill"
                                                            style={{ background: TEACHER_COLORS[t] }}
                                                            title={`Open ${subject} lessons for ${grade}`}
                                                            onClick={() => navigate(`/chapters/${encodeURIComponent(grade)}/${encodeURIComponent(subject)}`)}
                                                        >
                                                            {t}
                                                        </button>
                                                    ))}
                                                </div>
                                            ) : (
                                                <span className="na-label">—</span>
                                            )}
                                        </td>
                                    )
                                })}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default TeacherDashboard
