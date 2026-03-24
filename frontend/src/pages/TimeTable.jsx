import { useState, useMemo, useEffect, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { AuthContext } from '../context/AuthContext'
import TEACHER_DATA from '../data/teacherData'
import './TimeTable.css'

const DAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']
const GRADES = ['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10']

const PERIODS = [
    { time: '09:00-09:45', isBreak: false },
    { time: '09:45-10:30', isBreak: false },
    { time: '10:30-10:45', isBreak: true, label: 'Break' },
    { time: '10:45-11:30', isBreak: false },
    { time: '11:30-12:15', isBreak: false },
    { time: '12:15-01:00', isBreak: false },
    { time: '01:00-01:45', isBreak: true, label: 'Lunch' },
    { time: '01:45-02:30', isBreak: false },
    { time: '02:30-03:15', isBreak: false },
    { time: '03:15-04:00', isBreak: false },
]
const NUM_TEACHING_PERIODS = PERIODS.filter(p => !p.isBreak).length // 8

const CLASS_TEMPLATES = {
    'Grade 1': [
        { subject: 'Telugu', teacher: 'SHANKARAMMA' },
        { subject: 'Telugu', teacher: 'SHANKARAMMA' },
        { subject: 'English', teacher: 'G SIRISHA' },
        { subject: 'Maths', teacher: 'VINEELA' },
        { subject: 'Hindi', teacher: 'HURUNNISA' },
        { subject: 'EVS', teacher: 'SHASHIKALA' },
        { subject: 'Hindi', teacher: 'HURUNNISA' },
        { subject: 'Telugu', teacher: 'SHANKARAMMA' }
    ],
    'Grade 2': [
        { subject: 'Maths', teacher: 'VINEELA' },
        { subject: 'Hindi', teacher: 'HURUNNISA' },
        { subject: 'Maths', teacher: 'VINEELA' },
        { subject: 'English', teacher: 'G SIRISHA' },
        { subject: 'EVS', teacher: 'SHASHIKALA' },
        { subject: 'Telugu', teacher: 'SHANKARAMMA' },
        { subject: 'English', teacher: 'G SIRISHA' },
        { subject: 'Maths', teacher: 'VINEELA' }
    ],
    'Grade 3': [
        { subject: 'English', teacher: 'G SIRISHA' },
        { subject: 'Maths', teacher: 'VINEELA' },
        { subject: 'Hindi', teacher: 'HURUNNISA' },
        { subject: 'Telugu', teacher: 'SHANKARAMMA' },
        { subject: 'English', teacher: 'G SIRISHA' },
        { subject: 'Hindi', teacher: 'HURUNNISA' },
        { subject: 'EVS', teacher: 'SHASHIKALA' },
        { subject: 'English', teacher: 'G SIRISHA' }
    ],
    'Grade 4': [
        { subject: 'EVS', teacher: 'SHASHIKALA' },
        { subject: 'EVS', teacher: 'SHASHIKALA' },
        { subject: 'Telugu', teacher: 'SHANKARAMMA' },
        { subject: 'Hindi', teacher: 'HURUNNISA' },
        { subject: 'Maths', teacher: 'VINEELA' },
        { subject: 'English', teacher: 'G SIRISHA' },
        { subject: 'Maths', teacher: 'VINEELA' },
        { subject: 'EVS', teacher: 'SHASHIKALA' }
    ],
    'Grade 5': [
        { subject: 'Hindi', teacher: 'HURUNNISA' },
        { subject: 'English', teacher: 'G SIRISHA' },
        { subject: 'EVS', teacher: 'SHASHIKALA' },
        { subject: 'EVS', teacher: 'SHASHIKALA' },
        { subject: 'Telugu', teacher: 'SHANKARAMMA' },
        { subject: 'Maths', teacher: 'VINEELA' },
        { subject: 'Telugu', teacher: 'SHANKARAMMA' },
        { subject: 'Hindi', teacher: 'HURUNNISA' }
    ],
    'Grade 6': [
        { subject: 'Maths', teacher: 'PRABHAVATHI' },
        { subject: 'Science', teacher: 'G SIRISHA' },
        { subject: 'Social', teacher: 'DEVENDER' },
        { subject: 'English', teacher: 'PARVATHI' },
        { subject: 'Hindi', teacher: 'VIJAYALAKSHMI' },
        { subject: 'Telugu', teacher: 'MADHAVILATHA' },
        { subject: 'COMPUTER', teacher: 'COMPUTER' },
        { subject: 'Maths', teacher: 'PRABHAVATHI' }
    ],
    'Grade 7': [
        { subject: 'Telugu', teacher: 'MADHAVILATHA' },
        { subject: 'Maths', teacher: 'PRABHAVATHI' },
        { subject: 'English', teacher: 'PARVATHI' },
        { subject: 'Social', teacher: 'DEVENDER' },
        { subject: 'Telugu', teacher: 'MADHAVILATHA' },
        { subject: 'Hindi', teacher: 'VIJAYALAKSHMI' },
        { subject: 'Science', teacher: 'PRABHAVATHI' },
        { subject: 'Telugu', teacher: 'MADHAVILATHA' }
    ],
    'Grade 8': [
        { subject: 'English', teacher: 'PARVATHI' },
        { subject: 'Social', teacher: 'DEVENDER' },
        { subject: 'Hindi', teacher: 'VIJAYALAKSHMI' },
        { subject: 'P.S', teacher: 'GEETHA' },
        { subject: 'Maths', teacher: 'PRABHAVATHI' },
        { subject: 'B.S', teacher: 'HANUMANTH RAO' },
        { subject: 'Telugu', teacher: 'MADHAVILATHA' },
        { subject: 'ENG GRA', teacher: 'SHASHI VARDHINI' }
    ],
    'Grade 9': [
        { subject: 'Hindi', teacher: 'VIJAYALAKSHMI' },
        { subject: 'Telugu', teacher: 'MADHAVILATHA' },
        { subject: 'Social', teacher: 'DEVENDER' },
        { subject: 'Maths', teacher: 'GEETHA' },
        { subject: 'English', teacher: 'PARVATHI' },
        { subject: 'ENG GRA', teacher: 'SHASHI VARDHINI' },
        { subject: 'B.S', teacher: 'HANUMANTH RAO' },
        { subject: 'Science', teacher: 'PRABHAVATHI' }
    ],
    'Grade 10': [
        { subject: 'Social', teacher: 'DEVENDER' },
        { subject: 'English', teacher: 'PARVATHI' },
        { subject: 'Maths', teacher: 'GEETHA' },
        { subject: 'Telugu', teacher: 'MADHAVILATHA' },
        { subject: 'P.S', teacher: 'GEETHA' },
        { subject: 'B.S', teacher: 'HANUMANTH RAO' },
        { subject: 'ENG GRA', teacher: 'SHASHI VARDHINI' },
        { subject: 'Hindi', teacher: 'VIJAYALAKSHMI' }
    ]
}

// Find all subjects + teachers for a given grade
function getClassSubjects(grade) {
    if (CLASS_TEMPLATES[grade]) {
        return CLASS_TEMPLATES[grade]
    }

    // Fallback for grades without specific templates
    const list = []
    TEACHER_DATA.forEach(t => {
        t.assignments.forEach(a => {
            if (a.grades.includes(grade)) {
                list.push({ subject: a.subject, teacher: t.name.toUpperCase() })
            }
        })
    })

    const fullDaily = []
    for (let i = 0; i < NUM_TEACHING_PERIODS; i++) {
        if (list.length > 0) fullDaily.push(list[i % list.length])
        else fullDaily.push({ subject: '-', teacher: '-' })
    }
    return fullDaily
}

const ALL_SUBJECTS = ['Telugu', 'Hindi', 'English', 'Maths', 'Science', 'Social', 'P.S', 'B.S', 'EVS', 'ENG GRA', 'COMPUTER', '-'];

function TimeTable() {
    const navigate = useNavigate()
    const { user } = useContext(AuthContext)
    const [mode, setMode] = useState('ACADEMIC') // 'ACADEMIC' | 'TEACHER'

    // Academic mode state
    const [selectedClass, setSelectedClass] = useState('Grade 10')
    const [classSchedule, setClassSchedule] = useState([])
    const [isEditing, setIsEditing] = useState(false)
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

    useEffect(() => {
        const fetchTT = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/timetable/${selectedClass}`);
                if (res.data && res.data.length > 0) {
                    setClassSchedule(res.data);
                } else {
                    setClassSchedule(getClassSubjects(selectedClass));
                }
            } catch (err) {
                console.warn('Could not fetch timetable, defaults loaded.');
                setClassSchedule(getClassSubjects(selectedClass));
            }
        };
        if (mode === 'ACADEMIC') fetchTT();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedClass, mode]);

    const updateSlot = (pIdx, field, value) => {
        setClassSchedule(prev => prev.map((s, idx) => 
            idx === pIdx ? { ...s, [field]: value } : s
        ));
    };

    const handleSave = async () => {
        setSaving(true);
        setError('');
        try {
            await axios.put(`http://localhost:5000/api/timetable/${selectedClass}`, { schedule: classSchedule }, {
                headers: { Authorization: `Bearer ${user?.token}` }
            });
            setSuccess('✅ Timetable saved successfully!');
            setIsEditing(false);
            setTimeout(() => setSuccess(''), 3000);
        } catch (err) {
            console.error(err);
            setError('❌ Failed to save timetable.');
        } finally {
            setSaving(false);
        }
    };

    // Teacher mode state
    const [selectedTeacher, setSelectedTeacher] = useState('')
    const teacherSchedule = useMemo(() => {
        if (!selectedTeacher) return null
        const teacher = TEACHER_DATA.find(t => t.name === selectedTeacher)
        if (!teacher) return null

        // Build a grid for the teacher: 6 days x 8 teaching periods
        const grid = Array(6).fill(null).map(() => Array(NUM_TEACHING_PERIODS).fill(null))

        // Populate the teacher's schedule by reverse-mapping from the class templates
        GRADES.forEach(grade => {
            const gradeList = getClassSubjects(grade)

            // Assume the pattern: every day is exactly the same for that grade (matching current screenshot structure)
            // If the user's screenshots showed the same subject every day at the same time:
            gradeList.forEach((slot, pIdx) => {
                if (slot.teacher === selectedTeacher.toUpperCase()) {
                    // For this period (pIdx), this teacher teaches this subject to this grade.
                    // Copy this to all 6 days.
                    DAYS.forEach((_, dIdx) => {
                        grid[dIdx][pIdx] = {
                            subject: slot.subject,
                            grade: grade
                        }
                    })
                }
            })
        })

        return { teacher, grid }
    }, [selectedTeacher])

    return (
        <div className="tt-page">


            {/* Controls Row */}
            <div className="tt-controls-row">
                <button className="tt-back-text-btn" onClick={() => navigate(-1)}>← Back to Dashboard</button>

                <div className="tt-controls-right">
                    <div className="tt-tabs">
                        <button
                            className={`tt-tab ${mode === 'ACADEMIC' ? 'tt-tab--active' : ''}`}
                            onClick={() => setMode('ACADEMIC')}
                        >
                            Academic Timetable
                        </button>
                        <button
                            className={`tt-tab ${mode === 'TEACHER' ? 'tt-tab--active' : ''}`}
                            onClick={() => setMode('TEACHER')}
                        >
                            Teachers Timetable
                        </button>
                    </div>

                    {user?.role === 'Admin' && mode === 'ACADEMIC' && (
                        <div className="tt-admin-actions">
                            {!isEditing ? (
                                <button className="tt-action-btn tt-btn-edit" onClick={() => setIsEditing(true)}>✏️ Edit</button>
                            ) : (
                                <>
                                    <button className="tt-action-btn tt-btn-save" onClick={handleSave} disabled={saving}>
                                        {saving ? 'Saving...' : '💾 Save'}
                                    </button>
                                    <button className="tt-action-btn tt-btn-cancel" onClick={() => setIsEditing(false)}>Cancel</button>
                                </>
                            )}
                        </div>
                    )}

                    {mode === 'ACADEMIC' && (
                        <select
                            className="tt-select-compact"
                            value={selectedClass}
                            onChange={e => setSelectedClass(e.target.value)}
                        >
                            {GRADES.map(g => <option key={g} value={g}>{g.replace('Grade', 'Class')}</option>)}
                        </select>
                    )}
                    {mode === 'TEACHER' && (
                        <select
                            className="tt-select-compact"
                            value={selectedTeacher}
                            onChange={e => setSelectedTeacher(e.target.value)}
                        >
                            <option value="">Select Teacher</option>
                            {TEACHER_DATA.map(t => <option key={t.name} value={t.name}>{t.name}</option>)}
                        </select>
                    )}
                </div>
            </div>

            {/* Content Area */}
            <div className="tt-content-area">
                {success && <div className="tt-alert tt-alert--success">{success}</div>}
                {error && <div className="tt-alert tt-alert--error">{error}</div>}
                <div className="tt-card-header">
                    <div className="tt-icon-circle">🕒</div>
                    <div>
                        <h2 className="tt-card-title">
                            {mode === 'ACADEMIC'
                                ? `Academic Timetable - ${selectedClass.replace('Grade', 'Class')}`
                                : mode === 'TEACHER' && selectedTeacher
                                    ? `Teachers Timetable - ${selectedTeacher}`
                                    : 'Teachers Timetable'
                            }
                        </h2>
                    </div>
                </div>

                {/* Grid */}
                {mode === 'ACADEMIC' || (mode === 'TEACHER' && selectedTeacher) ? (
                    <div className="tt-table-container">
                        <table className="tt-table">
                            <thead>
                                <tr>
                                    <th className="tt-th-time">TIME</th>
                                    {DAYS.map(d => (
                                        <th key={d} className="tt-th-day">
                                            <span className={`tt-day-badge tt-day-${d.toLowerCase()}`}>{d}</span>
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {PERIODS.map((period, pIdx) => {
                                    if (period.isBreak) {
                                        return (
                                            <tr key={pIdx} className="tt-tr-break">
                                                <td className="tt-td-time">{period.time}</td>
                                                <td colSpan={6} className="tt-td-break-text">{period.label}</td>
                                            </tr>
                                        )
                                    }

                                    // Logical teaching period index (0-7)
                                    const teachingIdx = PERIODS.slice(0, pIdx).filter(p => !p.isBreak).length

                                    return (
                                        <tr key={pIdx}>
                                            <td className="tt-td-time">{period.time}</td>
                                            {DAYS.map((day, dIdx) => {
                                                if (mode === 'ACADEMIC') {
                                                    const slot = classSchedule[teachingIdx] || { subject: '-', teacher: '-' }
                                                    return (
                                                        <td key={dIdx} className={`tt-td-slot ${isEditing ? 'tt-td-slot--editing' : ''}`}>
                                                            {isEditing ? (
                                                                <div className="tt-slot-edit-form">
                                                                    <select 
                                                                        className="tt-edit-select"
                                                                        value={slot.subject} 
                                                                        onChange={(e) => updateSlot(teachingIdx, 'subject', e.target.value)}
                                                                    >
                                                                        {ALL_SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
                                                                    </select>
                                                                    <select 
                                                                        className="tt-edit-select"
                                                                        value={slot.teacher} 
                                                                        onChange={(e) => updateSlot(teachingIdx, 'teacher', e.target.value)}
                                                                    >
                                                                        <option value="-">-</option>
                                                                        {TEACHER_DATA.map(t => <option key={t.name} value={t.name.toUpperCase()}>{t.name}</option>)}
                                                                    </select>
                                                                </div>
                                                            ) : (
                                                                <>
                                                                    <div className="tt-slot-subj">{slot.subject}</div>
                                                                    <div className="tt-slot-teacher">{slot.teacher}</div>
                                                                </>
                                                            )}
                                                        </td>
                                                    )
                                                } else { // TEACHER
                                                    const slot = teacherSchedule.grid[dIdx][teachingIdx]
                                                    return (
                                                        <td key={dIdx} className="tt-td-slot">
                                                            {slot ? (
                                                                <>
                                                                    <div className="tt-slot-subj" style={{ color: teacherSchedule.teacher.color.accent }}>{slot.subject}</div>
                                                                    <div className="tt-slot-teacher">{slot.grade.replace('Grade', 'Class')}</div>
                                                                </>
                                                            ) : (
                                                                <div className="tt-slot-empty">-</div>
                                                            )}
                                                        </td>
                                                    )
                                                }
                                            })}
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="tt-empty-state">
                        <p>Please select a teacher from the dropdown above.</p>
                    </div>
                )}
            </div>

            <div className="tt-footer">
                <p>© 2026 Vivekananda Public School. All rights reserved.</p>
                <div className="tt-footer-contact">
                    <span>✉ vivekanandaschoolhyd@gmail.com</span>
                    <span>📞 040-23355998 / +91 9394073325</span>
                </div>
            </div>
        </div>
    )
}

export default TimeTable
