import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/layout/Header';
import HomePage from './pages/HomePage';
import CheckoutPage from './pages/CheckoutPage';

function App() {
  return (
    <Router>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Header />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
          </Routes>
        </main>
        
        <footer className="footer" style={{ padding: '60px 0', background: 'var(--light-grey)', color: 'var(--text-main)', marginTop: '80px', borderTop: '1px solid #e0e6ef' }}>
           <div className="container footer-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '40px' }}>
              <div>
                 <h2 style={{ fontSize: '20px', marginBottom: '24px' }} className="text-blue">TAFF <span style={{ background: 'var(--secondary-yellow)', padding: '0 4px', fontStyle: 'normal' }}>ELECTRONICS</span></h2>
                 <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
                    The Best Electronics in Nairobi. <br />
                    Laptops, Phones, Monitors and Accessories.
                 </p>
              </div>
              <div>
                 <h4 style={{ marginBottom: '24px' }}>Customer Support</h4>
                 <ul style={{ fontSize: '14px', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <li>Contact Us</li>
                    <li>Help Center</li>
                    <li>Our Policy</li>
                    <li>Returns & Replacements</li>
                 </ul>
              </div>
              <div>
                 <h4 style={{ marginBottom: '24px' }}>Logistics</h4>
                 <ul style={{ fontSize: '14px', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <li>Check Order Status</li>
                    <li>Nairobi Same Day</li>
                    <li>Upcountry Shipping</li>
                    <li>Mpesa Reconciliation</li>
                 </ul>
              </div>
              <div>
                 <h4 style={{ marginBottom: '24px' }}>Admin Dashboard</h4>
                 <ul style={{ fontSize: '14px', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <li>Order Management</li>
                    <li>Holiday Mode</li>
                    <li>Logistics Control</li>
                 </ul>
              </div>
           </div>
           
           <div className="container" style={{ marginTop: '60px', paddingTop: '24px', borderTop: '1px solid #ddd', fontSize: '12px', color: '#888', textAlign: 'center' }}>
              &copy; {new Date().getFullYear()} Taff Electronics Kenya. All rights reserved. Mpesa and Lipa Na Mpesa are trademarks of Safaricom PLC.
           </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
