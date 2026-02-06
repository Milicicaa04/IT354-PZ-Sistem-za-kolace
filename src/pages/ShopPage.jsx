import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import PageTransition from '../components/PageTransition';
import { useAlert } from '../context/AlertContext';

const ShopPage = () => {
  const [products, setProducts] = useState([]);
  const [ingredients, setIngredients] = useState([]);
  const [orders, setOrders] = useState([]); 
  const [searchTerm, setSearchTerm] = useState('');
  
  const { user } = useAuth();
  const navigate = useNavigate();
  const { showAlert, showPrompt } = useAlert();

  useEffect(() => {
    const fetchData = async () => {
        try {
          const [resProd, resIng, resOrders] = await Promise.all([
            axios.get('http://localhost:5000/products'),
            axios.get('http://localhost:5000/ingredients'),
            axios.get('http://localhost:5000/orders')
          ]);
          setProducts(resProd.data);
          setIngredients(resIng.data);
          setOrders(resOrders.data);
        } catch (e) { console.error(e); }
    };
    fetchData();
  }, []);

  const calculateTotalSold = (productId) => {
    let count = 0;
    orders.forEach(order => {
      order.stavke.forEach(stavka => {
        if (stavka.proizvodId === productId) {
          count += stavka.kolicina;
        }
      });
    });
    return count;
  };

  const calculateNutrition = (sastojciIds) => {
    let totalCalories = 0;
    let totalWeight = 0;
    if(!sastojciIds) return { totalCalories: 0, totalWeight: 0 };
    
    sastojciIds.forEach(id => {
      const ing = ingredients.find(i => i.id == id); 
      if (ing) {
        totalCalories += ing.kalorije;
        const grams = parseInt(ing.gramaza) || 0; 
        totalWeight += grams;
      }
    });
    return { totalCalories, totalWeight };
  };

  const handleOrder = (product) => {
    if (!user) {
      showAlert("Morate biti prijavljeni da biste naručili!", "Pažnja");
      navigate('/login');
      return;
    }

    showPrompt(
      `Koliko komada "${product.naziv}" želite da naručite?`,
      async (quantity) => { 
        const qtyNumber = parseInt(quantity);
        if (isNaN(qtyNumber) || qtyNumber <= 0) {
          showAlert("Molimo unesite ispravan broj!", "Greška");
          return;
        }

        const newOrder = {
          userId: user.id,
          datum: new Date().toISOString().split('T')[0],
          stavke: [{ proizvodId: product.id, naziv: product.naziv, kolicina: qtyNumber }],
          ukupnaCena: product.cena * qtyNumber,
          status: "U obradi"
        };

        try {
          await axios.post('http://localhost:5000/orders', newOrder);
          showAlert("Uspešno naručeno ! ");
          const res = await axios.get('http://localhost:5000/orders');
          setOrders(res.data);
        } catch (error) { 
            console.error(error); 
            showAlert("Došlo je do greške.", "Greška");
        }
      },
      "Naručivanje"
    );
  };

  const filteredProducts = products.filter(product => {
    return product.naziv.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <PageTransition>
      <div className="shop-container">
        <h2>Naša Ponuda</h2>
        <div className="filters-bar">
          <input 
            type="text" 
            placeholder="Pretraži kolače..." 
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="products-grid">
          {filteredProducts.map(product => {
            const nutrition = calculateNutrition(product.sastojciIds);
            const totalSold = calculateTotalSold(product.id);

            return (
              <ProductCard 
                key={product.id} 
                product={product}
                calories={nutrition.totalCalories}
                weight={nutrition.totalWeight}
                totalSold={totalSold}
                onOrder={handleOrder}
              />
            );
          })}
          {filteredProducts.length === 0 && <p>Nema kolača koji odgovaraju pretrazi.</p>}
        </div>
      </div>
    </PageTransition>
  );
};

export default ShopPage;