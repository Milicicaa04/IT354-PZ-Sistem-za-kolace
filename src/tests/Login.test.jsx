import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import LoginPage from '../pages/LoginPage';
import { BrowserRouter } from 'react-router-dom';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import axios from 'axios';

vi.mock('axios');

const mockLogin = vi.fn();
const mockShowAlert = vi.fn();
const mockNavigate = vi.fn();

vi.mock('../context/AuthContext', () => ({
  useAuth: () => ({ login: mockLogin })
}));

vi.mock('../context/AlertContext', () => ({
  useAlert: () => ({ showAlert: mockShowAlert })
}));

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

vi.mock('../components/PageTransition', () => ({
  default: ({ children }) => <div>{children}</div>
}));

describe('Login Stranica - Napredni Testovi', () => {
  
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('prikazuje grešku za prazna polja (Validation)', async () => {
    render(<BrowserRouter><LoginPage /></BrowserRouter>);
    
    const submitBtn = screen.getByRole('button', { name: /Prijavi se/i });
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(screen.getByText(/Korisničko ime je obavezno/i)).toBeInTheDocument();
      expect(screen.getByText(/Lozinka je obavezna/i)).toBeInTheDocument();
    });
  });

  it('uspešno loguje korisnika', async () => {
    const mockUser = { id: 1, username: 'pera', role: 'user', ime: 'Pera' };
    axios.get.mockResolvedValueOnce({ data: [mockUser] });

    render(<BrowserRouter><LoginPage /></BrowserRouter>);

    fireEvent.change(screen.getByLabelText(/Korisničko ime/i), { target: { value: 'pera' } });
    fireEvent.change(screen.getByLabelText(/Lozinka/i), { target: { value: 'sifra123' } });

    const submitBtn = screen.getByRole('button', { name: /Prijavi se/i });
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledWith(mockUser);
      expect(mockNavigate).toHaveBeenCalledWith('/ponuda');
      expect(mockShowAlert).toHaveBeenCalledWith(expect.stringMatching(/dobrodošli/i), expect.anything());
    });
  });

  it('prikazuje grešku za pogrešnu lozinku', async () => {
    axios.get.mockResolvedValueOnce({ data: [] });

    render(<BrowserRouter><LoginPage /></BrowserRouter>);

    fireEvent.change(screen.getByLabelText(/Korisničko ime/i), { target: { value: 'nepoznat' } });
    fireEvent.change(screen.getByLabelText(/Lozinka/i), { target: { value: 'greska' } });

    fireEvent.click(screen.getByRole('button', { name: /Prijavi se/i }));

    await waitFor(() => {
      expect(mockShowAlert).toHaveBeenCalledWith(expect.stringMatching(/pogrešno/i), expect.anything());
    });
  });

  it('uspešno registruje novog korisnika', async () => {
    // 1. GET vraća prazan niz (korisnik ne postoji)
    axios.get.mockResolvedValueOnce({ data: [] });
    
    // 2. POST mora vratiti status 201 jer tvoja komponenta ima uslov: if (res.status === 201)
    axios.post.mockResolvedValueOnce({ status: 201, data: { id: 123 } });

    render(<BrowserRouter><LoginPage /></BrowserRouter>);

    fireEvent.click(screen.getByText('Registruj se'));

    fireEvent.change(screen.getByLabelText('Ime'), { target: { value: 'Marko' } });
    fireEvent.change(screen.getByLabelText('Prezime'), { target: { value: 'Markovic' } });
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'marko@example.com' } });
    fireEvent.change(screen.getByLabelText('Korisničko ime'), { target: { value: 'marko123' } });
    fireEvent.change(screen.getByLabelText('Lozinka'), { target: { value: 'tajna123' } });

    const regBtn = screen.getByRole('button', { name: /Registruj se/i });
    fireEvent.click(regBtn);

    await waitFor(() => {
      expect(axios.post).toHaveBeenCalled();
      expect(mockShowAlert).toHaveBeenCalledWith(expect.stringMatching(/uspe/i), expect.anything());
    });
  });
});