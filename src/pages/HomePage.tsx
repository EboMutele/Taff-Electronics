import React, { useState, useEffect } from 'react';
import ProductCard from '../components/product/ProductCard';
import { useCartStore } from '../store/useCartStore';
import { getDeliveryEstimate, CUTOFF_HOUR, CUTOFF_MINUTE } from '../utils/deliveryLogic';
import { Clock, ShieldCheck, Truck, Headphones, MapPin } from 'lucide-react';
import { setHours, setMinutes, startOfDay } from 'date-fns';

const MOCK_PRODUCTS = [
  { id: '1', name: 'MacBook Pro 14" M3 Pro 18GB 512GB Space Black', price: 345000, image: 'https://m.media-amazon.com/images/I/616p+Y6u-KL._AC_SL1500_.jpg', category: 'Laptops', rating: 4.8, reviews: 124 },
  { id: '2', name: 'Samsung Galaxy S24 Ultra 512GB Titanium Gray', price: 165000, image: 'https://m.media-amazon.com/images/I/71RZA46GZOL._AC_SL1500_.jpg', category: 'Mobile Phones', rating: 4.9, reviews: 256 },
  { id: '3', name: 'LG 27" Ultragear QHD IPS 1ms 165Hz Monitor', price: 42000, image: 'https://m.media-amazon.com/images/I/616E3hL+rAL._AC_SL1318_.jpg', category: 'Monitors', rating: 4.7, reviews: 89 },
  { id: '4', name: 'Sony WH-1000XM5 Wireless Noise Cancelling Headphones', price: 38500, image: 'https://m.media-amazon.com/images/I/516L-Uq6eEL._AC_SL1200_.jpg', category: 'Accessories', rating: 4.8, reviews: 312 },
  { id: '5', name: 'Dell XPS 13 Core Ultra 7 32GB 1TB OLED Non-Touch', price: 215000, image: 'https://m.media-amazon.com/images/I/71vW1XbUtoL._AC_SL1500_.jpg', category: 'Laptops', rating: 4.6, reviews: 45 },
  { id: '6', name: 'iPhone 15 Pro Max 256GB Natural Titanium', price: 185000, image: 'https://m.media-amazon.com/images/I/81Os1ndA5GL._AC_SL1500_.jpg', category: 'Mobile Phones', rating: 4.9, reviews: 542 },
];

const HomePage = () => {
  const { location } = useCartStore();
  const [now, setNow] = useState(new Date());
  
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const estimate = getDeliveryEstimate(location, now) || { timeline: 'Standard Delivery', logic: 'Processing...', isSameDay: false };
  const cutoff = setMinutes(setHours(startOfDay(now), CUTOFF_HOUR), CUTOFF_MINUTE);
  const isBeforeCutoff = now.getTime() < cutoff.getTime();

  return (
    <div>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-text" style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <h1 style={{ fontSize: '32px', margin: 0 }}>New tech deals are here for upgrade season</h1>
            <p className="badge-yellow" style={{ margin: 0 }}>Ends today</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <p style={{ fontSize: '13px', margin: 0, opacity: 0.8 }}>Limited quantities. No rainchecks.</p>
            <button 
              className="btn btn-primary" 
              style={{ background: 'white', color: 'var(--primary-blue)', padding: '10px 24px', fontSize: '16px' }}>
              Shop now
            </button>
          </div>
        </div>
      </section>

      <div className="container">
         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
           <h2>Featured Products</h2>
           <div style={{ display: 'flex', gap: '8px' }}>
             <span className="btn" style={{ padding: '8px 16px', background: '#e0e6ef', fontSize: '14px' }}>Laptops</span>
             <span className="btn" style={{ padding: '8px 16px', background: '#e0e6ef', fontSize: '14px' }}>Phones</span>
             <span className="btn" style={{ padding: '8px 16px', background: '#e0e6ef', fontSize: '14px' }}>Monitors</span>
           </div>
         </div>

         <div className="product-grid">
           {MOCK_PRODUCTS.map((p) => (
             <ProductCard key={p.id} product={p} />
           ))}
         </div>

         <div className="features-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', padding: '60px 0', borderTop: '1px solid #eee' }}>
            <div style={{ textAlign: 'center' }}>
               <ShieldCheck size={40} color="var(--primary-blue)" style={{ marginBottom: '16px' }} />
               <h4>Authentic Products</h4>
               <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>100% Genuine electronics guaranteed.</p>
            </div>
            <div style={{ textAlign: 'center' }}>
               <Truck size={40} color="var(--primary-blue)" style={{ marginBottom: '16px' }} />
               <h4>Kenyas Best Logistics</h4>
               <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Local inventory for same day delivery.</p>
            </div>
            <div style={{ textAlign: 'center' }}>
               <Headphones size={40} color="var(--primary-blue)" style={{ marginBottom: '16px' }} />
               <h4>24/7 Support</h4>
               <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Expert help for all your tech needs.</p>
            </div>
            <div style={{ textAlign: 'center' }}>
               <MapPin size={40} color="var(--primary-blue)" style={{ marginBottom: '16px' }} />
               <h4>Mpesa Integration</h4>
               <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Secure payments via Lipa na Mpesa.</p>
            </div>
         </div>
      </div>
    </div>
  );
};

export default HomePage;
