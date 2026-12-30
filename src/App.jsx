import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import Collaboration from './pages/Collaboration';
import Events from './pages/Events';
import SocialImpact from './pages/SocialImpact';
import Contact from './pages/Contact';
import Admin from './pages/Admin';
import { PrivacyPolicy, Terms } from './pages/Legal';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/collaboration" element={<Collaboration />} />
        <Route path="/events" element={<Events />} />
        <Route path="/social-impact" element={<SocialImpact />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}
