import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function NavBar() {
  const { user, logout } = useAuth();
  
  const link = ({ isActive }) => ({
    fontWeight: isActive ? 'bold' : 'normal',
    color: isActive ? '#1d4ed8' : '#333',
    marginRight: 16,
    textDecoration: 'none'
  });

  return (
    <nav style={{ padding: '12px 24px', borderBottom: '1px solid #ddd', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ background: '#1d4ed8', color: 'white', borderRadius: 6, padding: '6px 10px', fontWeight: 'bold' }}>AS</div>
        <strong>My Portfolio</strong>
      </div>
      <div>
        <NavLink to="/" style={link}>Home</NavLink>
        <NavLink to="/projects" style={link}>Projects</NavLink>
        {user ? (
          <>
            <NavLink to="/profile" style={link}>My Profile</NavLink>
            <button onClick={logout} style={{ border: 'none', background: 'none', color: '#dc2626', cursor: 'pointer', fontWeight: 'bold' }}>Sign Out</button>
          </>
        ) : (
          <>
            <NavLink to="/signup" style={link}>Sign Up</NavLink>
            <NavLink to="/signin" style={link}>Sign In</NavLink>
          </>
        )}
      </div>
    </nav>
  );
}