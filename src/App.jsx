import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar'; 
import Footer from './components/Footer'
import Hero from './components/Hero';
import CategoryFilters from './components/CategoryFilters';
import Products from './components/Products';
import About from './pages/About';
import Seeds from './pages/Seeds';
import Pesticides from './pages/Pesticides';
import Fertilizers from './pages/Fertilizers';
import Contact from './pages/Contact';

function App() {
  return (
    <BrowserRouter>
    <Navbar />
    
    <Routes>
      <Route path="/" element={
        <>
          <Hero />
          <CategoryFilters />
          <Products />
        </> }
      />
      <Route path="/about" element={<About />} />
      <Route path="/seeds" element={<Seeds />} />
      <Route path="/pesticides" element={<Pesticides />} />
      <Route path="/fertilizers" element={<Fertilizers />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
    <Footer />
    </BrowserRouter>
  );
}

export default App;