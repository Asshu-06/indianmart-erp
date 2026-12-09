import React from 'react';
import { Outlet } from 'react-router-dom';
import { CartProvider } from '../../contexts/CartContext';
import { CustomerAuthProvider } from '../../contexts/CustomerAuthContext';
import ShopNavbar from '../../components/shop/ShopNavbar';
import ShopFooter from '../../components/shop/ShopFooter';

const ShopLayout: React.FC = () => (
  <CustomerAuthProvider>
    <CartProvider>
      {/* Full dark petrol storefront */}
      <div style={{ minHeight: '100vh', background: '#0F2022', display: 'flex', flexDirection: 'column' }}>
        <ShopNavbar />
        <main style={{ flex: 1 }}>
          <Outlet />
        </main>
        <ShopFooter />
      </div>
    </CartProvider>
  </CustomerAuthProvider>
);

export default ShopLayout;
