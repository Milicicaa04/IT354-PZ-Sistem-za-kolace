import React from 'react';
import { useAuth } from '../context/AuthContext';

const ProductCard = ({ product, calories, weight, totalSold, onOrder }) => {
  const { user } = useAuth();

  if (!product) return null; 

  return (
    <div className="product-card">
      <img 
        src={product.slika || 'https://via.placeholder.com/300'} 
        alt={product.naziv || 'Kolač'} 
        className="product-image" 
      />
      
      <div className="product-info">
        <h3>{product.naziv}</h3>
        <p className="desc">{product.opis}</p>
        
        <div className="nutrition-badge">
          <span title="Kalorije">🔥 {calories || 0} kcal</span>
          <span title="Ukupna težina">⚖️ {weight || 0}g</span>
        </div>

        <div className="price-row">
          <span className="price">{product.cena} RSD</span>
          
          {}
          {user && user.role === 'admin' ? (
         
            <div style={{
              background: '#f3f4f6', 
              padding: '8px 12px', 
              borderRadius: '8px', 
              color: '#374151',
              fontWeight: '600',
              fontSize: '0.9rem',
              border: '1px solid #e5e7eb'
            }}>
              Prodato: <span style={{color: '#be185d'}}>{totalSold}</span> kom.
            </div>
          ) : (
            <button onClick={() => onOrder(product)} className="add-btn">
              Naruči
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;