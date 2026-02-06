import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import PageTransition from '../components/PageTransition';
import { useAlert } from '../context/AlertContext';

const AdminPage = () => {
  const { showAlert, showConfirm } = useAlert();
  const [products, setProducts] = useState([]);
  const [ingredients, setIngredients] = useState([]); 
  
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [imageInputType, setImageInputType] = useState('url');

  const [ingredientForm, setIngredientForm] = useState({
    naziv: '',
    gramaza: '',
    kalorije: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [resProd, resIng] = await Promise.all([
        axios.get('http://localhost:5000/products'),
        axios.get('http://localhost:5000/ingredients')
      ]);
      setProducts(resProd.data);
      setIngredients(resIng.data);
    } catch (error) {
      console.error("Greška pri učitavanju:", error);
    }
  };

  const handleDeleteProduct = (id) => {
    showConfirm(
      'Da li ste sigurni da želite da obrišete ovaj kolač?',
      async () => {
        await axios.delete(`http://localhost:5000/products/${id}`);
        fetchData();
        showAlert('Kolač je uspešno obrisan!', 'Uspeh !');
      },
      'Brisanje kolača'
    );
  };

  const handleDeleteSelectedIngredients = () => {
    const selectedIds = formik.values.sastojciIds;
    
    if (selectedIds.length === 0) return;

    showConfirm(
      `Da li ste sigurni da želite trajno da obrišete ${selectedIds.length} izabranih sastojaka?`,
      async () => {
        try {
          for (const id of selectedIds) {
            await axios.delete(`http://localhost:5000/ingredients/${id}`);
          }
          await fetchData();
          formik.setFieldValue('sastojciIds', []); 
          showAlert("Sastojci uspešno obrisani!", "Gotovo");
        } catch (error) {
          showAlert("Došlo je do greške prilikom brisanja.", "Greška");
        }
      },
      'Pažnja!'
    );
  };

  const handleFileUpload = (e, setFieldValue) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        showAlert("Slika je prevelika! Molimo izaberite manju sliku.", "Greška");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setFieldValue('slika', reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const openAddModal = () => {
    setEditingId(null);
    setIngredientForm({ naziv: '', gramaza: '', kalorije: '' });
    setShowModal(true);
  };

  const openEditModal = (ing) => {
    setEditingId(ing.id);
    setIngredientForm({ 
      naziv: ing.naziv, 
      gramaza: ing.gramaza, 
      kalorije: ing.kalorije 
    });
    setShowModal(true);
  };

  const handleSaveIngredient = async (e) => {
    e.preventDefault();
    if (!ingredientForm.naziv || !ingredientForm.kalorije) {
      showAlert("Naziv i kalorije su obavezni!", "Greška");
      return;
    }

    const payload = {
      naziv: ingredientForm.naziv,
      gramaza: ingredientForm.gramaza,
      kalorije: Number(ingredientForm.kalorije)
    };

    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/ingredients/${editingId}`, payload);
      } else {
        await axios.post('http://localhost:5000/ingredients', {
          ...payload,
          id: Date.now().toString()
        });
      }
      setShowModal(false);
      fetchData();
    } catch (error) {
      showAlert("Greška pri čuvanju sastojka.", "Greška");
    }
  };

  const formik = useFormik({
    initialValues: {
      naziv: '',
      opis: '',
      cena: '',
      slika: '',
      sastojciIds: []
    },
    validationSchema: Yup.object({
      naziv: Yup.string().required('Naziv je obavezan'),
      cena: Yup.number().positive('Cena mora biti pozitivna').required('Cena je obavezna'),
      slika: Yup.string().required('Slika je obavezna'),
      sastojciIds: Yup.array().min(1, 'Izaberite bar jedan sastojak')
    }),
    onSubmit: async (values, { resetForm }) => {
      await axios.post('http://localhost:5000/products', {
        ...values,
        id: Date.now().toString()
      });
      resetForm();
      setImageInputType('url');
      fetchData();
      showAlert('Kolač uspešno dodat!', 'Čestitamo!');
    },
  });

  const hasSelectedIngredients = formik.values.sastojciIds.length > 0;

  return (
    <PageTransition>
      <div className="admin-container">
        <h2>Admin Panel - Upravljanje Kolačima</h2>

        <div className="admin-form-box">
          <h3>Dodaj novi kolač</h3>
          <form onSubmit={formik.handleSubmit}>
            
            <div className="form-grid-row">
              <div>
                <input 
                  className="admin-input" type="text" placeholder="Naziv kolača" name="naziv"
                  onChange={formik.handleChange} value={formik.values.naziv} 
                />
                {formik.errors.naziv && <div className="validation-error">{formik.errors.naziv}</div>}
              </div>
              <div>
                <input 
                  className="admin-input" type="number" placeholder="Cena (RSD)" name="cena"
                  onChange={formik.handleChange} value={formik.values.cena} 
                />
                {formik.errors.cena && <div className="validation-error">{formik.errors.cena}</div>}
              </div>
            </div>

            <div className="form-group">
              <input 
                className="admin-input" type="text" placeholder="Kratak opis" name="opis"
                onChange={formik.handleChange} value={formik.values.opis} 
              />
            </div>

            <div className="form-group">
              <label style={{marginBottom: '10px', display: 'block', fontWeight: 'bold'}}>Izvor slike:</label>
              
              <div className="image-source-toggle">
                <label className={`toggle-btn ${imageInputType === 'url' ? 'active' : ''}`}>
                  <input 
                    type="radio" name="imgType" checked={imageInputType === 'url'} 
                    onChange={() => { setImageInputType('url'); formik.setFieldValue('slika', ''); }}
                  /> 
                  Link (URL)
                </label>

                <label className={`toggle-btn ${imageInputType === 'file' ? 'active' : ''}`}>
                  <input 
                    type="radio" name="imgType" checked={imageInputType === 'file'} 
                    onChange={() => { setImageInputType('file'); formik.setFieldValue('slika', ''); }}
                  /> 
                  Otpremi sa računara
                </label>
              </div>

              {imageInputType === 'url' ? (
                <input 
                  className="admin-input" type="text" placeholder="Nalepi URL slike ovde" name="slika"
                  onChange={formik.handleChange} value={formik.values.slika} 
                />
              ) : (
                <div className="file-upload-wrapper">
                  <input 
                    className="admin-input" type="file" accept="image/*"
                    onClick={(e) => (e.target.value = null)}
                    onChange={(e) => handleFileUpload(e, formik.setFieldValue)} 
                    style={{padding: '10px'}}
                  />
                </div>
              )}
              
              {formik.values.slika && (
                <div style={{marginTop: '15px', textAlign: 'center', padding: '10px', border: '1px dashed #ccc', borderRadius: '8px'}}>
                  <p style={{fontSize: '0.8rem', color: '#666', margin: '0 0 5px 0'}}>Pregled:</p>
                  <img src={formik.values.slika} alt="Pregled" style={{maxHeight: '150px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)'}} />
                </div>
              )}
              {formik.errors.slika && <div className="validation-error">{formik.errors.slika}</div>}
            </div>
            
            <div className="ingredients-selection">
              <div className="ingredients-header">
                <span>Izaberi sastojke (za kalkulator):</span>
                
                <div>
                  <button 
                    type="button" 
                    className={`delete-ing-btn ${hasSelectedIngredients ? 'active' : ''}`}
                    onClick={handleDeleteSelectedIngredients}
                    disabled={!hasSelectedIngredients}
                    title={hasSelectedIngredients ? "Obriši selektovane sastojke" : "Selektuj sastojke za brisanje"}
                  >
                    X Obriši izabrane
                  </button>

                  <button type="button" className="add-ingredient-btn" onClick={openAddModal}>
                    + Dodaj novi
                  </button>
                </div>
              </div>

              <div className="checkbox-grid">
                {ingredients.map(ing => (
                  <div key={ing.id} className="ingredient-item">
                    <input
                      type="checkbox"
                      name="sastojciIds"
                      value={ing.id}
                      onChange={formik.handleChange}
                      checked={formik.values.sastojciIds.includes(ing.id)}
                      id={`ing-${ing.id}`}
                    />
                    
                    <label htmlFor={`ing-${ing.id}`}>
                      <strong>{ing.naziv}</strong> <span style={{color:'#666', fontSize:'0.85rem'}}>({ing.gramaza}) - {ing.kalorije} kcal</span>
                    </label>
                    
                    <button type="button" className="edit-icon-btn" onClick={() => openEditModal(ing)} title="Izmeni sastojak">✏️</button>
                  </div>
                ))}
              </div>
              {formik.errors.sastojciIds ? <div className="validation-error">{formik.errors.sastojciIds}</div> : null}
            </div>
            <br></br>
            <button type="submit" className="add-btn">Sačuvaj Kolač</button>
          </form>
        </div>

        {showModal && (
          <div className="modal-overlay">
            <div className="modal-content">
              <h3>{editingId ? "Izmeni Sastojak" : "Novi Sastojak"}</h3>
              <form onSubmit={handleSaveIngredient}>
                <div className="form-group">
                  <label>Naziv sastojka</label>
                  <input 
                    className="admin-input" type="text" value={ingredientForm.naziv}
                    onChange={(e) => setIngredientForm({...ingredientForm, naziv: e.target.value})} required 
                  />
                </div>
                <div className="form-grid-row">
                  <div>
                    <label>Gramaža (npr. 50g)</label>
                    <input 
                      className="admin-input" type="text" value={ingredientForm.gramaza}
                      onChange={(e) => setIngredientForm({...ingredientForm, gramaza: e.target.value})} required 
                    />
                  </div>
                  <div>
                    <label>Kalorije</label>
                    <input 
                      className="admin-input" type="number" value={ingredientForm.kalorije}
                      onChange={(e) => setIngredientForm({...ingredientForm, kalorije: e.target.value})} required 
                    />
                  </div>
                </div>
                
                <div className="modal-buttons">
                  <button type="button" className="cancel-btn" onClick={() => setShowModal(false)}>Odustani</button>
                  <button type="submit" className="save-btn">{editingId ? "Sačuvaj izmene" : "Dodaj"}</button>
                </div>
              </form>
            </div>
          </div>
        )}

        <table className="admin-table">
          <thead>
            <tr>
              <th>Slika</th>
              <th>Naziv</th>
              <th>Cena</th>
              <th>Akcija</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id}>
                <td><img src={p.slika} alt="" width="50" style={{borderRadius: '4px'}} /></td>
                <td>{p.naziv}</td>
                <td>{p.cena} RSD</td>
                <td>
                  <button onClick={() => handleDeleteProduct(p.id)} className="delete-btn">Obriši</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageTransition>
  );
};

export default AdminPage;