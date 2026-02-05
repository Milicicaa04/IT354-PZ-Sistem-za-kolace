import React, { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import PageTransition from '../components/PageTransition';
import { useAlert } from '../context/AlertContext';

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const { showAlert } = useAlert();
  
  const [isRegister, setIsRegister] = useState(false);

  const loginFormik = useFormik({
    initialValues: { username: '', password: '' },
    validationSchema: Yup.object({
      username: Yup.string().required('Korisničko ime je obavezno'),
      password: Yup.string().required('Lozinka je obavezna'),
    }),
    onSubmit: async (values) => {
      try {
        const res = await axios.get(`http://localhost:5000/users?username=${values.username}&password=${values.password}`);
        
        if (res.data.length > 0) {
          const user = res.data[0];
          login(user);
          navigate(user.role === 'admin' ? '/admin' : '/ponuda');
          showAlert(`Dobrodošli nazad, ${user.ime}!`, "Uspešna prijava");
        } else {
          showAlert('Pogrešno korisničko ime ili lozinka', "Greška");
        }
      } catch (err) {
        showAlert('Greška na serveru.', "Greška");
      }
    },
  });


const registerFormik = useFormik({
  initialValues: { ime: '', prezime: '', email: '', username: '', password: '' },
  validationSchema: Yup.object({
    ime: Yup.string().required('Obavezno'),
    prezime: Yup.string().required('Obavezno'),
    email: Yup.string().email('Neispravan email').required('Obavezno'),
    username: Yup.string().min(3, 'Min 3 karaktera').required('Obavezno'),
    password: Yup.string().min(6, 'Min 6 karaktera').required('Obavezno'),
  }),
  onSubmit: async (values, { resetForm }) => {
    try {
      const res = await axios.get(`http://localhost:5000/users`);
      const allUsers = res.data;

      const userExists = allUsers.some(u => u.username.toLowerCase() === values.username.toLowerCase());

      if (userExists) {
        showAlert('Korisničko ime je već zauzeto!', "Greška");
        return; 
      }

      const newUser = {
        id: Date.now().toString(),
        role: 'user',
        ime: values.ime,
        prezime: values.prezime,
        email: values.email,
        username: values.username,
        password: values.password
      };

      const postResponse = await axios.post('http://localhost:5000/users', newUser);

      if (postResponse.status === 201) {
        showAlert('Uspešna registracija! Sada se možete prijaviti.', "Uspeh");
        resetForm();
        setIsRegister(false);
      }
    } catch (err) {
      console.error("Detalji greške:", err);
      showAlert('Došlo je do greške pri povezivanju sa serverom.', "Greška");
    }
  },
});

  return (
    <PageTransition>
      <div className="login-container">
        <div className="login-box">
          <h2 style={{color: '#be185d', marginBottom: '20px', textAlign: 'center'}}>
            {isRegister ? 'Registracija' : 'Prijava'}
          </h2>
          
          {!isRegister ? (
            /* --- LOGIN FORMA --- */
            <form onSubmit={loginFormik.handleSubmit}>
              <div className="form-group">
                {/* DODAT htmlFor */}
                <label htmlFor="login-username">Korisničko ime</label>
                {/* DODAT id */}
                <input 
                  id="login-username"
                  className="admin-input" 
                  type="text" 
                  name="username"
                  onChange={loginFormik.handleChange} 
                  onBlur={loginFormik.handleBlur} 
                  value={loginFormik.values.username}
                />
                {loginFormik.touched.username && loginFormik.errors.username && <div className="validation-error">{loginFormik.errors.username}</div>}
              </div>

              <div className="form-group">
                <label htmlFor="login-password">Lozinka</label>
                <input 
                  id="login-password"
                  className="admin-input" 
                  type="password" 
                  name="password"
                  onChange={loginFormik.handleChange} 
                  onBlur={loginFormik.handleBlur} 
                  value={loginFormik.values.password}
                />
                {loginFormik.touched.password && loginFormik.errors.password && <div className="validation-error">{loginFormik.errors.password}</div>}
              </div>

              <button type="submit" className="login-btn">Prijavi se</button>
              
              <p className="hint" style={{textAlign: 'center', marginTop: '15px'}}>
                Nemaš nalog?{' '}
                <span onClick={() => setIsRegister(true)} style={{color: '#be185d', fontWeight: 'bold', cursor: 'pointer', textDecoration: 'underline'}}>
                  Registruj se
                </span>
              </p>
            </form>
          ) : (
            /* --- REGISTRACIJA FORMA --- */
            <form onSubmit={registerFormik.handleSubmit}>
              <div className="form-grid-row" style={{marginBottom: '0'}}>
                <div className="form-group">
                  <label htmlFor="reg-ime">Ime</label>
                  <input 
                    id="reg-ime"
                    className="admin-input" type="text" name="ime" 
                    onChange={registerFormik.handleChange} value={registerFormik.values.ime} 
                  />
                  {registerFormik.touched.ime && registerFormik.errors.ime && <div className="validation-error">{registerFormik.errors.ime}</div>}
                </div>
                <div className="form-group">
                  <label htmlFor="reg-prezime">Prezime</label>
                  <input 
                    id="reg-prezime"
                    className="admin-input" type="text" name="prezime" 
                    onChange={registerFormik.handleChange} value={registerFormik.values.prezime} 
                  />
                  {registerFormik.touched.prezime && registerFormik.errors.prezime && <div className="validation-error">{registerFormik.errors.prezime}</div>}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="reg-email">Email</label>
                <input 
                  id="reg-email"
                  className="admin-input" type="email" name="email" 
                  onChange={registerFormik.handleChange} value={registerFormik.values.email} 
                />
                {registerFormik.touched.email && registerFormik.errors.email && <div className="validation-error">{registerFormik.errors.email}</div>}
              </div>

              <div className="form-group">
                <label htmlFor="reg-username">Korisničko ime</label>
                <input 
                  id="reg-username"
                  className="admin-input" type="text" name="username" 
                  onChange={registerFormik.handleChange} value={registerFormik.values.username} 
                />
                {registerFormik.touched.username && registerFormik.errors.username && <div className="validation-error">{registerFormik.errors.username}</div>}
              </div>

              <div className="form-group">
                <label htmlFor="reg-password">Lozinka</label>
                <input 
                  id="reg-password"
                  className="admin-input" type="password" name="password" 
                  onChange={registerFormik.handleChange} value={registerFormik.values.password} 
                />
                {registerFormik.touched.password && registerFormik.errors.password && <div className="validation-error">{registerFormik.errors.password}</div>}
              </div>

              <button type="submit" className="login-btn">Registruj se</button>

              <p className="hint" style={{textAlign: 'center', marginTop: '15px'}}>
                Već imaš nalog?{' '}
                <span onClick={() => setIsRegister(false)} style={{color: '#be185d', fontWeight: 'bold', cursor: 'pointer', textDecoration: 'underline'}}>
                  Prijavi se
                </span>
              </p>
            </form>
          )}
        </div>
      </div>
    </PageTransition>
  );
};

export default LoginPage;