import { useState, useEffect, useContext } from 'react'
import axios from 'axios'
import { AuthContext } from '../context/AuthContext'
import STUDENTS from '../data/studentsData'
import TEACHER_DATA from '../data/teacherData'
import './Attendance.css'

const GRADES = Object.keys(STUDENTS);

function Attendance() {
    const { user } = useContext(AuthContext);
    const [type, setType] = useState('Student'); // 'Student' | 'Teacher'
    const [grade, setGrade] = useState(GRADES[0] || 'Grade 1');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const initializeRecords = () => {
        if (type === 'Student') {
            const list = STUDENTS[grade] || [];
            setRecords(list.map(s => ({ name: s.name, id: s.rollNo, status: 'Present' })));
        } else {
            setRecords(TEACHER_DATA.map(t => ({ 
                name: t.name, 
                id: t.name, 
                status: 'Present',
                details: t.assignments.map(a => a.subject).join(', ')
            })));
        }
    };

    useEffect(() => {
        const fetchAttendance = async () => {
            setLoading(true);
            setError('');
            setSuccess('');
            try {
                const res = await axios.get(`http://localhost:5000/api/attendance`, {
                    params: { date, type, grade: type === 'Student' ? grade : undefined }
                });
                if (res.data && res.data.records) {
                    const loadedRecords = res.data.records.map(r => {
                        if (type === 'Teacher') {
                            const match = TEACHER_DATA.find(t => t.name === r.name);
                            if (match) r.details = match.assignments.map(a => a.subject).join(', ');
                        }
                        return r;
                    });
                    setRecords(loadedRecords);
                } else {
                    initializeRecords();
                }
            } catch (err) {
                console.warn('Could not fetch existing attendance, using defaults.');
                initializeRecords();
            } finally {
                setLoading(false);
            }
        };
        fetchAttendance();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [date, type, grade]);

    const toggleStatus = (id) => {
        setRecords(prev => prev.map(r => 
            r.id === id ? { ...r, status: r.status === 'Present' ? 'Absent' : 'Present' } : r
        ));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');
        try {
            await axios.post(`http://localhost:5000/api/attendance`, {
                date, type, grade: type === 'Student' ? grade : undefined, records
            });
            setSuccess('✅ Attendance saved successfully!');
            setTimeout(() => setSuccess(''), 3000);
        } catch (err) {
            console.error(err);
            setError('❌ Failed to save attendance. Verify connection.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="atd-page">
            <div className="atd-header">
                <div>
                    <h1 className="atd-title">Daily Attendance</h1>
                    <p className="atd-subtitle">Track presence for students and staff</p>
                </div>
                
                <div className="atd-filters">
                    <input 
                        className="atd-input" 
                        type="date" 
                        value={date} 
                        onChange={(e) => setDate(e.target.value)} 
                        max={new Date().toISOString().split('T')[0]}
                    />
                </div>
            </div>

            {/* Type Tabs */}
            <div className="atd-tabs">
                <button 
                    className={`atd-tab-btn ${type === 'Student' ? 'atd-tab-btn--active' : ''}`}
                    onClick={() => setType('Student')}
                >
                    👨‍🎓 Students
                </button>
                <button 
                    className={`atd-tab-btn ${type === 'Teacher' ? 'atd-tab-btn--active' : ''}`}
                    onClick={() => setType('Teacher')}
                >
                    👩‍🏫 Teachers
                </button>
            </div>

            {/* Student Grade Filter */}
            {type === 'Student' && (
                <div className="atd-grade-selector">
                    <label className="atd-label">Select Grade:</label>
                    <select 
                        className="atd-select" 
                        value={grade} 
                        onChange={(e) => setGrade(e.target.value)}
                    >
                        {GRADES.map(g => <option key={g} value={g}>{g}</option>)}
                    </select>
                </div>
            )}

            {/* Notifications */}
            {success && <div className="atd-alert atd-alert--success">{success}</div>}
            {error && <div className="atd-alert atd-alert--error">{error}</div>}

            {/* List View */}
            <form className="atd-form" onSubmit={handleSubmit}>
                {loading ? (
                    <div className="atd-placeholder">⏳ Loading records...</div>
                ) : records.length === 0 ? (
                    <div className="atd-placeholder">No records found for this criteria.</div>
                ) : (
                    <div className="atd-list">
                        {records.map((r) => (
                            <div 
                                key={r.id} 
                                className={`atd-card ${(type === 'Teacher' && user?.role !== 'Admin') ? 'atd-card--disabled' : ''} ${r.status === 'Absent' ? 'atd-card--absent' : ''}`}
                                onClick={() => {
                                    if (type === 'Teacher' && user?.role !== 'Admin') return; // Only Admin can edit Teacher attendance
                                    toggleStatus(r.id);
                                }}
                            >
                                <div className="atd-card-info">
                                    <span className="atd-card-badge">
                                        {type === 'Student' ? `#${r.id}` : (r.details || 'Staff')}
                                    </span>
                                    <span className="atd-card-name">{r.name}</span>
                                </div>
                                <button 
                                    type="button"
                                    className={`atd-toggle-btn ${r.status === 'Absent' ? 'atd-toggle-btn--absent' : 'atd-toggle-btn--present'}`}
                                >
                                    {r.status === 'Present' ? '✅ Present' : '❌ Absent'}
                                </button>
                            </div>
                        ))}
                    </div>
                )}

                <div className="atd-footer">
                    <button 
                        type="submit" 
                        className="atd-submit-btn" 
                        disabled={submitting || loading || records.length === 0 || (type === 'Teacher' && user?.role !== 'Admin')}
                    >
                        {submitting ? '⏳ Saving...' : '💾 Save Attendance'}
                    </button>
                </div>
            </form>
        </div>
    )
}

export default Attendance;
