import React from 'react';
import { useCartStore } from '../../store/useCartStore';
import { getDeliveryEstimate } from '../../utils/deliveryLogic';
import { ShoppingCart, CheckCircle } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
}

const ProductCard = ({ product }: { product: Product }) => {
  const { addItem, location } = useCartStore();
  const estimate = getDeliveryEstimate(location, new Date());

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} className="product-image" />
      <div className="product-info">
        <h3 className="product-title">{product.name}</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '8px', color: '#ffc107', fontSize: '14px' }}>
          {'★'.repeat(Math.floor(product.rating))} ({product.reviews})
        </div>
        <p className="product-price">KES {product.price.toLocaleString()}</p>
        
        <div className="delivery-badge">
          {estimate.isSameDay ? (
             <><CheckCircle size={14} /> Get it Today</>
          ) : (
            <><CheckCircle size={14} /> {estimate.timeline}</>
          )}
        </div>
      </div>
      
      <button 
        className="btn btn-primary" 
        style={{ width: '100%', marginTop: 'auto' }}
        onClick={() => addItem({ ...product, quantity: 1 })}
      >
        <ShoppingCart size={18} />
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
