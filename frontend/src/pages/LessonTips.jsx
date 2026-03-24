import { useParams, useNavigate } from 'react-router-dom'
import TEACHER_DATA from '../data/teacherData'
import './LessonTips.css'

const TIPS = [
    { text: <>Know <strong>why</strong> the topic matters.</> },
    { text: <>Note the author/inventor and <strong>discovery time</strong>.</> },
    { text: <><strong>Define</strong> what the topic is about.</> },
    { text: <>Spot <strong>real-world applications</strong>.</> },
    { text: <><strong>Explore keywords</strong> and core ideas.</> },
    { text: <>Capture a <strong>summary</strong> of the topic.</> },
    { text: <><strong>Write your own student notes</strong>.</> },
    { text: <>Prepare detailed notes for <strong>deeper understanding</strong>.</> },
    { text: <>Explain where/<strong>how to apply</strong> the topic.</> },
    { text: <>Set a <strong>time plan</strong> to finish learning.</> },
    { text: <>Get <strong>teacher feedback</strong> and appreciation.</> },
    { text: <>Do periodic reviews to <strong>reinforce learning</strong>.</> },
    { text: <>Track progress with <strong>exams and reports</strong>.</> },
    { text: <>Track <strong>examination Performance</strong>.</> },
]

function getTeacher(grade, subject) {
    const matches = []
    TEACHER_DATA.forEach(({ name, assignments }) => {
        assignments.forEach(({ subject: sub, grades }) => {
            if (sub === subject && grades.includes(grade)) matches.push(name)
        })
    })
    return matches
}

function LessonTips() {
    const { grade, subject, chapter } = useParams()
    const navigate = useNavigate()

    const gradeLabel = decodeURIComponent(grade)
    const subjectLabel = decodeURIComponent(subject)
    const chapterName = decodeURIComponent(chapter)
    const teachers = getTeacher(gradeLabel, subjectLabel)

    return (
        <div className="lt-page">
            {/* Header */}
            <div className="lt-header">
                {/* Row 1: nav buttons */}
                <div className="lt-header-nav">
                    <button className="lt-back-btn" onClick={() => navigate(-1)}>← Back</button>
                    <button className="lt-dashboard-btn" onClick={() => navigate('/')}>🏠 Dashboard</button>
                </div>
                {/* Row 2: info badges centered */}
                <div className="lt-info-badges">
                    <span className="lt-badge lt-badge--class">🏫 {gradeLabel}</span>
                    <span className="lt-badge lt-badge--subject">📚 {subjectLabel}</span>
                    {teachers.length > 0 && (
                        <span className="lt-badge lt-badge--teacher">👩‍🏫 {teachers.join(' · ')}</span>
                    )}
                </div>
                {/* Chapter title */}
                <div className="lt-title-block">
                    <div>
                        <h1 className="lt-chapter-title">{chapterName}</h1>
                        <p className="lt-subtitle">Study guide and learning tips for this index</p>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="lt-content">
                <div className="lt-tips-card">
                    <div className="lt-tips-header">
                        <span className="lt-tips-icon">💡</span>
                        <div>
                            <h2 className="lt-tips-title">Learning Tips</h2>
                            <p className="lt-tips-sub">Follow these steps to master this topic</p>
                        </div>
                    </div>

                    <ol className="lt-tips-list">
                        {TIPS.map((tip, i) => (
                            <li key={i} className="lt-tip-item">
                                <span className="lt-tip-num">{i + 1}</span>
                                <span className="lt-tip-text">{tip.text}</span>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </div>
    )
}

export default LessonTips
