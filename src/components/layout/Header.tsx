import React from 'react';
import { ShoppingCart, Search, MapPin, Menu, User, ChevronDown } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';
import { Link } from 'react-router-dom';

const Header = () => {
  const items = useCartStore((state) => state.items);
  const cartCount = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="navbar">
      <div className="top-bar">
        <div className="container top-bar-content">
          <span>Taff Electronics Outlet</span>
          <span>Taff Electronics Business</span>
        </div>
      </div>

      <div className="nav-main">
        <div className="container nav-content">
          <Link to="/" className="logo">
            TAFF <span>ELECTRONICS</span>
          </Link>

          <div className="nav-menu-btn">
            <Menu size={24} />
            <span>Menu</span>
          </div>

          <div className="search-bar">
            <input type="text" placeholder="Search Taff Electronics" />
            <div className="search-icon-btn">
              <Search size={20} />
            </div>
          </div>

          <div className="nav-actions">
            <div className="nav-action-item">
              <MapPin size={20} />
              <span>Location <ChevronDown size={14} /></span>
            </div>
            
            <div className="nav-action-item">
              <User size={20} />
              <span>Sign In <ChevronDown size={14} /></span>
            </div>

            <Link to="/checkout" className="nav-action-item">
              <div style={{ position: 'relative' }}>
                <ShoppingCart size={28} />
                {cartCount > 0 && (
                  <span style={{ 
                    position: 'absolute', 
                    top: '-6px', 
                    right: '-6px', 
                    background: 'var(--secondary-yellow)', 
                    color: 'var(--primary-blue)', 
                    borderRadius: '50%', 
                    padding: '2px 6px', 
                    fontSize: '11px', 
                    fontWeight: 'bold',
                    border: '2px solid var(--primary-blue)'
                  }}>
                    {cartCount}
                  </span>
                )}
              </div>
              <span style={{ fontSize: '18px' }}>Cart</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="nav-sub">
        <div className="container nav-sub-list">
          <span>Top Deals</span>
          <span>Deal of the Day</span>
          <span>Discover</span>
          <span>Memberships</span>
          <span style={{ marginLeft: 'auto' }}>Recently Viewed <ChevronDown size={14} /></span>
          <span>Order Status</span>
          <span>Saved Items <ChevronDown size={14} /></span>
        </div>
      </div>
    </nav>
  );
};

export default Header;
