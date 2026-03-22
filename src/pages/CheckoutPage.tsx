import React, { useState } from 'react';
import { useCartStore } from '../store/useCartStore';
import { getDeliveryEstimate } from '../utils/deliveryLogic';
import { CreditCard, Truck, ShieldCheck, ShoppingCart, Trash2, Clock, MapPin } from 'lucide-react';

const CheckoutPage = () => {
  const { items, location, setLocation, removeItem, updateQuantity, clearCart } = useCartStore();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'UPFRONT' | 'POD'>('UPFRONT');
  const [ordering, setOrdering] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = location === 'NAIROBI' ? 350 : 800;
  const total = subtotal + shipping;

  const estimate = getDeliveryEstimate(location, new Date());

  const handlePlaceOrder = () => {
    if (!phoneNumber || phoneNumber.length < 10) {
      alert('Please enter a valid Mpesa phone number.');
      return;
    }
    setOrdering(true);
    // Mock STK Push delay
    setTimeout(() => {
      setOrdering(false);
      setOrderComplete(true);
      clearCart();
    }, 2500);
  };

  if (orderComplete) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '100px 0' }}>
        <ShieldCheck size={80} color="var(--success)" style={{ marginBottom: '24px' }} />
        <h1>Order Placed Successfully!</h1>
        <p style={{ margin: '16px 0', fontSize: '18px' }}>We have sent a confirmation message to {phoneNumber}.</p>
        <p>Delivery: <strong>{estimate.timeline}</strong></p>
        <button className="btn btn-primary" onClick={() => (window.location.href = '/')}>Return Home</button>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '100px 0' }}>
         <ShoppingCart size={60} style={{ marginBottom: '24px', opacity: 0.3 }} />
         <h2>Your cart is empty.</h2>
         <p style={{ margin: '16px 0' }}>Explore our premium electronics and laptops.</p>
         <button className="btn btn-primary" onClick={() => (window.location.href = '/')}>Continue Shopping</button>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="checkout-container">
        <div className="checkout-main">
          
          <div className="checkout-step">
            <h2><MapPin size={24} color="var(--primary-blue)" /> 1. Delivery Details</h2>
            <div className="form-group">
               <label>Delivery Location</label>
               <select value={location} onChange={(e) => setLocation(e.target.value as any)}>
                 <option value="NAIROBI">Nairobi (Same Day Available)</option>
                 <option value="OUTSIDE">Outside Nairobi (Upcountry)</option>
               </select>
            </div>
            
            <div className="delivery-banner">
              <Clock size={24} />
              <div>
                <strong>{estimate.timeline}</strong>
                <p style={{ fontSize: '14px' }}>{estimate.logic}</p>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
               <div className="form-group">
                 <label>Full Name</label>
                 <input type="text" placeholder="e.g. John Doe" />
               </div>
               <div className="form-group">
                 <label>Email Address</label>
                 <input type="email" placeholder="e.g. john@example.com" />
               </div>
            </div>
            <div className="form-group">
               <label>Address / Apartment / Street</label>
               <input type="text" placeholder="e.g. Westlands, Delta Towers, 4th Floor" />
            </div>
          </div>

          <div className="checkout-step">
            <h2><CreditCard size={24} color="var(--primary-blue)" /> 2. Payment Method</h2>
            <p style={{ marginBottom: '16px', fontSize: '14px', color: 'var(--text-muted)' }}>Exclusive Mpesa Payments Only.</p>
            
            <div 
               style={{ 
                 display: 'flex', 
                 alignItems: 'center', 
                 gap: '12px', 
                 padding: '16px', 
                 border: paymentMethod === 'UPFRONT' ? '2px solid var(--primary-blue)' : '1px solid #ddd',
                 borderRadius: '8px',
                 cursor: 'pointer',
                 marginBottom: '12px',
                 background: paymentMethod === 'UPFRONT' ? '#f0f7ff' : 'white'
               }}
               onClick={() => setPaymentMethod('UPFRONT')}
            >
               <input type="radio" checked={paymentMethod === 'UPFRONT'} readOnly />
               <div>
                 <strong>Mpesa via STK Push (Pay Now)</strong>
                 <p style={{ fontSize: '12px' }}>Faster processing. We send a prompt to your phone.</p>
               </div>
            </div>

            <div 
               style={{ 
                 display: 'flex', 
                 alignItems: 'center', 
                 gap: '12px', 
                 padding: '16px', 
                 border: paymentMethod === 'POD' ? '2px solid var(--primary-blue)' : '1px solid #ddd',
                 borderRadius: '8px',
                 cursor: 'pointer',
                 background: paymentMethod === 'POD' ? '#f0f7ff' : 'white'
               }}
               onClick={() => setPaymentMethod('POD')}
            >
               <input type="radio" checked={paymentMethod === 'POD'} readOnly />
               <div>
                 <strong>Mpesa Pay on Delivery</strong>
                 <p style={{ fontSize: '12px' }}>Only available for specific areas in Nairobi.</p>
               </div>
            </div>

            <div className="form-group" style={{ marginTop: '24px' }}>
               <label>Mpesa Phone Number</label>
               <input 
                 type="text" 
                 placeholder="e.g. 0712345678" 
                 value={phoneNumber} 
                 onChange={(e) => setPhoneNumber(e.target.value)}
                 style={{ fontSize: '18px', fontWeight: '800', letterSpacing: '1px' }}
               />
               <p style={{ fontSize: '12px', marginTop: '4px', color: '#666' }}>Enter the number you wish to receive the Mpesa prompt on.</p>
            </div>
          </div>

          <div className="checkout-step">
             <h2><ShieldCheck size={24} color="var(--primary-blue)" /> 3. Review Items</h2>
             {items.map(item => (
                <div key={item.id} style={{ display: 'flex', gap: '16px', marginBottom: '16px', borderBottom: '1px solid #eee', paddingBottom: '16px' }}>
                   <img src={item.image} style={{ width: '80px', height: '80px', objectFit: 'contain' }} />
                   <div style={{ flex: 1 }}>
                      <h4 style={{ fontSize: '14px' }}>{item.name}</h4>
                      <p style={{ color: 'var(--text-muted)', fontSize: '12px' }}>{item.category}</p>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
                         <strong>KES {item.price.toLocaleString()}</strong>
                         <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <select value={item.quantity} onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))} style={{ width: '60px', padding: '4px' }}>
                               {[1,2,3,4,5].map(v => <option key={v} value={v}>{v}</option>)}
                            </select>
                            <Trash2 size={18} color="var(--error)" style={{ cursor: 'pointer' }} onClick={() => removeItem(item.id)} />
                         </div>
                      </div>
                   </div>
                </div>
             ))}
          </div>
        </div>

        <div className="order-summary">
           <h3 style={{ marginBottom: '24px' }}>Order Summary</h3>
           <div className="summary-row">
              <span>Items Total</span>
              <span>KES {subtotal.toLocaleString()}</span>
           </div>
           <div className="summary-row">
              <span>Shipping Fee ({location === 'NAIROBI' ? 'Nairobi' : 'Upcountry'})</span>
              <span>KES {shipping.toLocaleString()}</span>
           </div>
           
           <div className="summary-total">
              <div className="summary-row">
                 <span>Total</span>
                 <span>KES {total.toLocaleString()}</span>
              </div>
           </div>

           <button 
             className="btn btn-secondary" 
             style={{ width: '100%', padding: '16px', marginTop: '24px', fontSize: '18px' }}
             disabled={ordering}
             onClick={handlePlaceOrder}
           >
             {ordering ? 'SENDING STK PUSH...' : `PLACE ORDER (KES ${total.toLocaleString()})`}
           </button>
           
           <div style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center', marginTop: '16px', color: '#666', fontSize: '12px' }}>
              <ShieldCheck size={14} color="var(--success)" />
              Secure Checkout via Mpesa
           </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
