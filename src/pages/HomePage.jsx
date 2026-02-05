import React, { useState, useEffect } from 'react';
import axios from 'axios';
import logoImg from '../assets/logo.png'; 

const HomePage = () => {
  const [advice, setAdvice] = useState('');

  useEffect(() => {
    axios.get('https://api.adviceslip.com/advice')
      .then(response => {
        setAdvice(response.data.slip.advice);
      })
      .catch(error => console.error("Greška pri dohvatanju saveta:", error));
  }, []);

  return (
    <div className="home-container">
      
      {}
      <div className="zooming-bg"></div>
      
      {}
      <div className="hero-content">
        <header className="hero">
          
          {}
          <img src={logoImg} alt="Slatki Kutak Logo" className="hero-logo" />
          
          <h1>Dobrodošli u Slatki Kutak</h1>
          <p>Najbolji kolači u gradu, napravljeni s ljubavlju.</p>
          
          <div className="api-box">
            <h3>💡 Slatki savet dana:</h3>
            <p>"{advice}"</p>
          </div>
          
          <a href="/ponuda" className="cta-button">Pogledaj Ponudu</a>
        </header>
      </div>
    </div>
  );
};

export default HomePage;