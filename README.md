# 🍰 Slatki Kutak - Online Poslastičarnica
**Student:** Milica Milić 5924  
**Univerzitet:** Metropolitan | **Predmet:** IT354 - Web sistemi 1



## 📝 O Projektu
Aplikacija "Slatki Kutak" je moderan e-commerce sistem za online prodaju i upravljanje poslastičarnicom razvijen u **React** okruženju. Fokus projekta je na personalizovanom korisničkom iskustvu, naprednim kalkulacijama nutritivnih vrednosti i potpunom administrativnom kontrolom nad zalihama.

## 🚀 Ključne Funkcionalnosti (N2 Nivo)

### 1. Dinamički Kalkulator Nutrijenata
Aplikacija automatski obračunava ukupne kalorije i gramažu svakog kolača na osnovu niza sastojaka povezanih u bazi podataka. 
- *Tehnički detalj:* Koristi `Array.reduce` i `parseInt` logiku za obradu string-broj podataka.

### 2. Custom Modalni Sistem (Alert Context)
Umesto standardnih brauzer prozora, implementiran je globalni Context API sistem za:
- **Alerts:** Obaveštenja o uspehu/grešci.
- **Confirmations:** Potvrda brisanja proizvoda/sastojaka.
- **Prompts:** Unos količine prilikom naručivanja direktno u modalnom prozoru.

### 3. Admin Dashboard & CMS
- **CRUD Proizvoda:** Dodavanje kolača putem URL linka ili **Base64 upload-a slike** sa računara.
- **Upravljanje Sastojcima:** Dodavanje, izmena i masovno brisanje sastojaka.
- **Statistika prodaje:** Admin ima uvid u realnom vremenu koliko je koji kolač prodat (agregacija podataka iz svih narudžbina).

### 4. Autentifikacija i Zaštita Ruta
- Implementiran `AuthContext` sa perzistencijom (LocalStorage).
- `ProtectedRoute` komponenta koja sprečava pristup Admin panelu korisnicima koji nemaju `admin` rolu.

## 🧪 Testiranje
Projekat sadrži sveobuhvatan paket testova (Unit & Integration) koristeći **Vitest** i **React Testing Library**:
- **Unit testovi:** Provera logike kalkulatora kalorija.
- **Integration testovi:** Simulacija celokupnog Login i Register procesa (Mocking Axios).
- **Component testovi:** Provera ispravnog renderovanja i interakcije na karticama proizvoda.



## 🛠 Tehnologije
- **Frontend:** React 18, Vite
- **State Management:** Context API
- **Forme i Validacija:** Formik, Yup
- **Animacije:** Framer Motion
- **HTTP Klijent:** Axios
- **Backend (Mock):** JSON-Server
- **Styling:** CSS3 (Custom Variables & Animations)

## 📦 Pokretanje
1. Klonirajte repo: `git clone [link]`
2. Instalacija: `npm install`
3. Pokretanje baze: `npx json-server --watch db.json --port 5000`
4. Pokretanje aplikacije: `npm run dev`

---
*Projekat urađen kao deo predispitnih obaveza na Univerzitetu Metropolitan.*