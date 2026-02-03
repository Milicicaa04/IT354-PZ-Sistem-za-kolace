
import React, { createContext, useContext, useState } from 'react';

const AlertContext = createContext();


export const useAlert = () => useContext(AlertContext);


export const AlertProvider = ({ children }) => {
  const [alertState, setAlertState] = useState({
    isOpen: false,
    type: 'alert', 
    title: '',
    message: '',
    onConfirm: null,
  });

  const [promptValue, setPromptValue] = useState('');

  const showAlert = (message, title = 'Obaveštenje') => {
    setAlertState({ isOpen: true, type: 'alert', title, message, onConfirm: null });
  };

  const showConfirm = (message, onConfirmAction, title = 'Potvrda') => {
    setAlertState({ isOpen: true, type: 'confirm', title, message, onConfirm: onConfirmAction });
  };

  const showPrompt = (message, onConfirmAction, title = 'Unos', defaultValue = '1') => {
    setPromptValue(defaultValue);
    setAlertState({ 
      isOpen: true, 
      type: 'prompt', 
      title, 
      message, 
      onConfirm: onConfirmAction 
    });
  };

  const closeAlert = () => {
    setAlertState({ ...alertState, isOpen: false });
  };

  const handleConfirm = () => {
    if (alertState.onConfirm) {
      if (alertState.type === 'prompt') {
        alertState.onConfirm(promptValue);
      } else {
        alertState.onConfirm();
      }
    }
    closeAlert();
  };

  return (
    <AlertContext.Provider value={{ showAlert, showConfirm, showPrompt }}>
      {children}
      
      {alertState.isOpen && (
        <div className="custom-alert-overlay">
          <div className="custom-alert-box">
            <h3 className="alert-title">{alertState.title}</h3>
            <p className="alert-message">{alertState.message}</p>
            
            {alertState.type === 'prompt' && (
              <input 
                type="number" 
                className="alert-input"
                value={promptValue}
                onChange={(e) => setPromptValue(e.target.value)}
                autoFocus
                min="1"
              />
            )}
            
            <div className="alert-buttons">
              {(alertState.type === 'confirm' || alertState.type === 'prompt') && (
                <button type="button" className="alert-btn cancel" onClick={closeAlert}>
                  Odustani
                </button>
              )}
              <button type="button" className="alert-btn confirm" onClick={handleConfirm}>
                {alertState.type === 'confirm' ? 'Da, potvrdi' : 'U redu'}
              </button>
            </div>
          </div>
        </div>
      )}
    </AlertContext.Provider>
  );
};
