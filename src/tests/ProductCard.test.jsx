import { render, screen, fireEvent } from '@testing-library/react';
import ProductCard from '../components/ProductCard';
import { vi } from 'vitest';

vi.mock('../context/AuthContext', () => ({
  useAuth: () => ({
    user: { role: 'user' } 
  })
}));

describe('ProductCard Komponenta', () => {
  const mockProduct = {
    id: 1,
    naziv: 'Čokoladna Torta',
    opis: 'Najlepša torta',
    cena: 500,
    slika: 'test.jpg'
  };

  it('prikazuje naziv i cenu proizvoda', () => {
    render(
      <ProductCard 
        product={mockProduct} 
        calories={200} 
        weight={150} 
        onOrder={() => {}} 
      />
    );

    expect(screen.getByText('Čokoladna Torta')).toBeInTheDocument();
    expect(screen.getByText('500 RSD')).toBeInTheDocument();
    expect(screen.getByText(/200 kcal/i)).toBeInTheDocument();
  });

  it('poziva onOrder funkciju kada se klikne dugme', () => {
    const handleOrder = vi.fn(); 
    
    render(
      <ProductCard 
        product={mockProduct} 
        calories={200} 
        weight={150} 
        onOrder={handleOrder} 
      />
    );

    const button = screen.getByText('Naruči');
    fireEvent.click(button);
    
    expect(handleOrder).toHaveBeenCalledTimes(1);
    expect(handleOrder).toHaveBeenCalledWith(mockProduct);
  });
});