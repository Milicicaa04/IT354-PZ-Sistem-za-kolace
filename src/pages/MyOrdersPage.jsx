import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import PageTransition from '../components/PageTransition';

const MyOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      axios.get(`http://localhost:5000/orders?userId=${user.id}`)
        .then(res => setOrders(res.data))
        .catch(err => console.error(err));
    }
  }, [user]);

  if (!user) return <div className="shop-container">Ulogujte se prvo.</div>;

  return (
    <PageTransition>
      <div className="shop-container">
        <h2>Moje Narudžbine</h2>
        {orders.length === 0 ? (
          <p>Nemate prethodnih narudžbina.</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Datum</th>
                <th>Proizvodi</th>
                <th>Ukupno</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order.id}>
                  <td>{order.datum}</td>
                  <td>
                    {order.stavke.map((stavka, index) => (
                      <div key={index}>
                        {stavka.naziv} (x{stavka.kolicina})
                      </div>
                    ))}
                  </td>
                  <td>{order.ukupnaCena} RSD</td>
                  <td>
                    <span style={{
                      color: order.status === 'U obradi' ? 'orange' : 'green',
                      fontWeight: 'bold'
                    }}>
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </PageTransition>
  );
};

export default MyOrdersPage;