import React from 'react';
import { Link } from 'react-router-dom';
import logoImg from '../assets/logo.png'; 

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3 className="footer-brand-title">
            <img src={logoImg} alt="Logo" className="footer-logo-icon" />
            Slatki Kutak
          </h3>
          <p>Najslađe mesto u gradu za vaše proslave i svakodnevno uživanje.</p>
        </div>

        <div className="footer-section">
          <h4>Brzi Linkovi</h4>
          <ul>
            <li><Link to="/">Početna</Link></li>
            <li><Link to="/ponuda">Ponuda</Link></li>
            <li><Link to="/login">Prijava</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Kontakt Info</h4>
          <p>📍 Trg Slobode 4, Beograd</p>
          <p>📞 +381 60 123 4567</p>
          <p>✉️ info@slatkikutak.rs</p>
          <p>⏰ Pon-Sub: 08:00 - 22:00</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Slatki Kutak. Milica Milic 5924.</p>
      </div>
    </footer>
  );
};

export default Footer;