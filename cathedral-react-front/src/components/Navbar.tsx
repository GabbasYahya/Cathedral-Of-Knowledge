import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { logout, getCurrentUser } from '../services/AuthService';

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const user = getCurrentUser();
  const isLoggedIn = !!user;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="main-header">
      <div className="logo-container">
        <img src="/assets/logo.png" alt="Cathedral Logo" className="logo-img" style={{ height: '50px', marginRight: '1rem', filter: 'drop-shadow(0 0 5px rgba(191, 175, 139, 0.5))' }} />
        <h1 className="gothic-title">Cathedral of Knowledge</h1>
      </div>
      <nav className="main-nav">
        <Link to="/" className="nav-link">Sanctuary</Link>
        <Link to="/courses" className="nav-link">Scriptorium</Link>
        {!isLoggedIn ? (
          <>
            <Link to="/login" className="nav-link">Initiation</Link>
            <Link to="/register" className="nav-link">Oath</Link>
          </>
        ) : (
          <>
            <Link to="/profile" className="nav-link" style={{ color: 'var(--color-highlight)' }}>Grimoire</Link>
            <span className="nav-text" style={{ color: 'var(--color-text-secondary)' }}>{user.username}</span>
            <button onClick={handleLogout} className="nav-link btn-logout" style={{ background: 'none', border: 'none', cursor: 'pointer' }}>Excommunicate</button>
          </>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
