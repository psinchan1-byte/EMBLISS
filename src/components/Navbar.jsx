import React from 'react';
import { NavLink } from 'react-router-dom';
import { Heart } from 'lucide-react';

const Navbar = () => {
  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      height: '80px',
      backgroundColor: 'rgba(255, 240, 243, 0.85)',
      backdropFilter: 'blur(12px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 4rem',
      zIndex: 1000,
      borderBottom: '1px solid rgba(251, 111, 146, 0.1)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <Heart size={22} className="heart-outline" style={{ color: 'var(--dusty-pink)', fill: 'rgba(251, 111, 146, 0.1)' }} />
        <span style={{
          fontSize: '1.6rem',
          letterSpacing: '0.25em',
          fontWeight: '700',
          color: 'var(--text-charcoal)'
        }}>EMBLISS</span>
      </div>

      <div style={{ display: 'flex', gap: '3.5rem' }}>
        <NavLink to="/" style={({ isActive }) => ({
          color: isActive ? 'var(--dusty-pink)' : 'var(--text-light)',
          fontSize: '0.95rem',
          textTransform: 'uppercase',
          letterSpacing: '0.15em',
          fontWeight: isActive ? '700' : '500',
          transition: 'var(--transition)'
        })}>Home</NavLink>

        <NavLink to="/shop" style={({ isActive }) => ({
          color: isActive ? 'var(--dusty-pink)' : 'var(--text-light)',
          fontSize: '0.95rem',
          textTransform: 'uppercase',
          letterSpacing: '0.15em',
          fontWeight: isActive ? '700' : '500',
          transition: 'var(--transition)'
        })}>Shop</NavLink>

        <NavLink to="/contact" style={({ isActive }) => ({
          color: isActive ? 'var(--dusty-pink)' : 'var(--text-light)',
          fontSize: '0.95rem',
          textTransform: 'uppercase',
          letterSpacing: '0.15em',
          fontWeight: isActive ? '700' : '500',
          transition: 'var(--transition)'
        })}>Contact</NavLink>
      </div>

      <div style={{ width: '120px' }}></div> {/* Spacer for balance */}
    </nav>
  );
};

export default Navbar;
