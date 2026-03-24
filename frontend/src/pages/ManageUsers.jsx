import { useState, useEffect, useContext } from 'react'
import axios from 'axios'
import { AuthContext } from '../context/AuthContext'
import './ManageUsers.css'

function ManageUsers() {
    const [users, setUsers] = useState([])
    const [isLoading, setIsLoading] = useState(false)
    
    // Form states
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [role, setRole] = useState('Teacher')
    const [submitting, setSubmitting] = useState(false)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')
    const [editingUser, setEditingUser] = useState(null)

    const { user } = useContext(AuthContext)
    const API_BASE = 'http://localhost:5000/api';
    const headers = { Authorization: `Bearer ${user?.token}` };

    useEffect(() => {
        if (user?.token) {
            fetchUsers();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [user?.token]);

    const fetchUsers = async () => {
        setIsLoading(true);
        try {
            const res = await axios.get(`${API_BASE}/auth/users`, { headers });
            setUsers(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    const handleCreateUser = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');
        setSuccess('');
        try {
            if (editingUser) {
                const payload = { username, role };
                if (password) payload.password = password;
                await axios.put(`${API_BASE}/auth/users/${editingUser._id}`, payload, { headers });
                setSuccess(`✅ User updated successfully: ${username}`);
            } else {
                await axios.post(`${API_BASE}/auth/register`, { username, password, role }, { headers });
                setSuccess(`✅ User created successfully: ${username}`);
            }
            setUsername('');
            setPassword('');
            setEditingUser(null);
            fetchUsers();
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.error || 'Failed to submit. Check inputs.');
        } finally {
            setSubmitting(false);
        }
    };

    const handleEditClick = (u) => {
        setEditingUser(u);
        setUsername(u.username);
        setRole(u.role);
        setPassword('');
        setSuccess('');
        setError('');
    };

    const handleDeleteUser = async (id) => {
        if (!window.confirm('Are you sure you want to delete this user?')) return;
        try {
            await axios.delete(`${API_BASE}/auth/users/${id}`, { headers });
            fetchUsers(); // Refresh
        } catch (err) {
            console.error(err);
            alert('Failed to delete user.');
        }
    };

    return (
        <div className="mu-page">
            <div className="mu-header">
                <div>
                    <h1 className="mu-title">Manage Logins</h1>
                    <p className="mu-subtitle">Create and manage accounts for the dashboard portal</p>
                </div>
            </div>

            <div className="mu-grid">
                {/* LEFT: Create User Form */}
                <div className="mu-card mu-form-card">
                    <h3 className="mu-card-title">{editingUser ? `Edit User: ${editingUser.username}` : 'Create New User'}</h3>
                    {error && <div className="mu-alert mu-alert--error">{error}</div>}
                    {success && <div className="mu-alert mu-alert--success">{success}</div>}

                    <form onSubmit={handleCreateUser} className="mu-form">
                        <div className="mu-group">
                            <label className="mu-label">Username</label>
                            <input 
                                className="mu-input"
                                type="text" 
                                value={username} 
                                onChange={(e) => setUsername(e.target.value)} 
                                required 
                                placeholder="Enter username"
                            />
                        </div>
                        <div className="mu-group">
                            <label className="mu-label">Password</label>
                            <input 
                                className="mu-input"
                                type="password" 
                                value={password} 
                                onChange={(e) => setPassword(e.target.value)} 
                                required 
                                placeholder="Enter password"
                            />
                        </div>
                        <div className="mu-group">
                            <label className="mu-label">Role</label>
                            <select className="mu-select" value={role} onChange={(e) => setRole(e.target.value)}>
                                <option value="Teacher">Teacher</option>
                                <option value="Admin">Admin</option>
                            </select>
                        </div>
                        <div className="mu-form-actions">
                            <button type="submit" className="mu-submit-btn" disabled={submitting}>
                                {submitting ? 'Saving...' : editingUser ? 'Save Changes' : 'Create Account'}
                            </button>
                            {editingUser && (
                                <button 
                                    type="button" 
                                    className="mu-cancel-btn"
                                    onClick={() => {
                                        setEditingUser(null);
                                        setUsername('');
                                        setPassword('');
                                    }}
                                >
                                    Cancel
                                </button>
                            )}
                        </div>
                    </form>
                </div>

                {/* RIGHT: User List */}
                <div className="mu-card mu-list-card">
                    <h3 className="mu-card-title">Existing Users</h3>
                    {isLoading ? (
                        <div className="mu-placeholder">⏳ Loading users...</div>
                    ) : users.length === 0 ? (
                        <div className="mu-placeholder">No users found.</div>
                    ) : (
                        <div className="mu-list">
                            {users.map((u) => (
                                <div key={u._id} className="mu-item">
                                    <div className="mu-item-info">
                                        <span className="mu-item-name">{u.username}</span>
                                        <span className={`mu-item-badge mu-item-badge--${u.role.toLowerCase()}`}>
                                            {u.role}
                                        </span>
                                    </div>
                                    <div className="mu-item-actions">
                                        <button 
                                            className="mu-edit-btn" 
                                            onClick={() => handleEditClick(u)}
                                        >
                                            ✏️
                                        </button>
                                        {u.username !== 'admin' && (
                                            <button 
                                                className="mu-delete-btn" 
                                                onClick={() => handleDeleteUser(u._id)}
                                            >
                                                🗑️
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default ManageUsers;
