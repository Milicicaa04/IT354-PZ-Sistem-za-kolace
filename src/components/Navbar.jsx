import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import logoImg from '../assets/logo.png';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <img src={logoImg} alt="Logo" className="nav-logo-icon" />
        Slatki Kutak
      </Link>

      <ul className="nav-links">

        {user && (
          <li className="user-greeting">Zdravo, {user.ime}</li>
        )}

        <li><Link to="/ponuda">Ponuda</Link></li>
        
        {user ? (
          <>
            
            {user.role === 'admin' && (
              <li><Link to="/admin" style={{color: '#fca5a5'}}>Admin Panel</Link></li>
            )}

            {user.role === 'user' && (
              <li><Link to="/moje-narudzbine">Moje narudžbine</Link></li>
            )}

            <li><button onClick={handleLogout} className="logout-btn">Odjavi se</button></li>
          </>
        ) : (
          <li><Link to="/login">Prijava</Link></li>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;