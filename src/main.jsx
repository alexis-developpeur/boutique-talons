/* eslint-disable react-refresh/only-export-components */
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import AppRoutes from './routes';
import './index.css';

const Root = () => {
  return (
    <CartProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </CartProvider>
  );
};

createRoot(document.getElementById('root')).render(
  <Root />
);