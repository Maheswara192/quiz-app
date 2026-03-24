import { Link, NavLink } from 'react-router-dom'
import { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'
import './Header.css'

const NAV_ITEMS = [
    { label: 'Admissions', to: '/admissions' },
    { label: 'Attendance', to: '/attendance' },
    { label: 'Time Table', to: '/timetable' },
    { label: 'Teacher Assign', to: '/teachers' },
    { label: 'Subject Index', to: '/subjects' },
]

function Header() {
    const { user, logout } = useContext(AuthContext);

    if (!user) return null; // Hide Navbar if not logged in

    const navItems = [...NAV_ITEMS];
    if (user.role === 'Admin') {
        navItems.push({ label: 'Manage Logins', to: '/manage-users' });
    }

    return (
        <header className="global-header">
            {/* Logo */}
            <Link to="/" className="logo-container">
                <img
                    src="/smartedz-logo.png"
                    alt="SmartEdz Logo"
                    className="logo-img"
                />
                <span className="logo-text">
                    <span className="logo-text--dark">Smart</span><span className="logo-text--blue">Edz</span>
                </span>
            </Link>

            {/* Nav links */}
            <nav className="header-nav">
                {navItems.map(({ label, to }) => (
                    <NavLink
                        key={to}
                        to={to}
                        className={({ isActive }) =>
                            `header-nav-link${isActive ? ' header-nav-link--active' : ''}`
                        }
                    >
                        {label}
                    </NavLink>
                ))}

                <button onClick={logout} className="header-logout-btn">
                    🚪 Logout
                </button>
            </nav>
        </header>
    )
}

export default Header
