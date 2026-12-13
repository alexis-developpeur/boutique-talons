import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Catalogue from './pages/Catalogue';
import Produit from './pages/Produit';

// Routes principales
export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/catalogue" element={<Catalogue />} />
      <Route path="/produit/:slug" element={<Produit />} />
      <Route path="*" element={<Home />} />
    </Routes>
  );
}
