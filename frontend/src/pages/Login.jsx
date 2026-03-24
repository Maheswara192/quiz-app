import { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { AuthContext } from '../context/AuthContext'
import './Login.css'

function Login() {
    const [username, setUsername] = useState('admin')
    const [password, setPassword] = useState('admin123')
    const [activeTab, setActiveTab] = useState('Admin')
    const [submitting, setSubmitting] = useState(false)
    const [error, setError] = useState('')
    
    const { login } = useContext(AuthContext)
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');
        try {
            const res = await axios.post('http://localhost:5000/api/auth/login', { username, password });
            if (res.data.token) {
                login(res.data);
                navigate('/');
            }
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.error || '❌ Invalid credentials. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    const handleTabChange = (role) => {
        setActiveTab(role);
        if (role === 'Admin') {
            setUsername('admin');
            setPassword('admin123');
        } else {
            setUsername('teacher');
            setPassword('teacher123');
        }
    };

    return (
        <div className="login-page">
            <div className="login-card">
                <div className="login-tabs">
                    <button 
                        type="button" 
                        className={`login-tab-btn ${activeTab === 'Admin' ? 'login-tab-btn--active' : ''}`}
                        onClick={() => handleTabChange('Admin')}
                    >
                        👨‍💼 Admin
                    </button>
                    <button 
                        type="button" 
                        className={`login-tab-btn ${activeTab === 'Teacher' ? 'login-tab-btn--active' : ''}`}
                        onClick={() => handleTabChange('Teacher')}
                    >
                        👩‍🏫 Teacher
                    </button>
                </div>

                <div className="login-logo">
                    <img src="/smartedz-logo.png" alt="SmartEdz" className="login-logo-img" />
                    <h2>Smart<span>Edz</span></h2>
                </div>
                <p className="login-subtitle">Sign in to access your dashboard</p>

                {error && <div className="login-alert">{error}</div>}

                <form className="login-form" onSubmit={handleSubmit}>
                    <div className="login-group">
                        <label className="login-label">Username</label>
                        <input 
                            className="login-input"
                            type="text" 
                            placeholder="Enter username" 
                            value={username} 
                            onChange={(e) => setUsername(e.target.value)} 
                            required 
                        />
                    </div>
                    <div className="login-group">
                        <label className="login-label">Password</label>
                        <input 
                            className="login-input"
                            type="password" 
                            placeholder="Enter password" 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                            required 
                        />
                    </div>
                    <button type="submit" className="login-submit-btn" disabled={submitting}>
                        {submitting ? 'Authenticating...' : 'Sign In'}
                    </button>
                </form>
            </div>
        </div>
    )
}

export default Login;
