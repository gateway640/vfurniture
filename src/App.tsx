import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ModeProvider } from './context/ModeContext';
import { QuoteProvider } from './context/QuoteContext';
import { ScrollToTop } from './components/common/ScrollToTop';
import { Navbar } from './components/layout/Navbar';
import { QuoteDrawer } from './components/layout/QuoteDrawer';
import { Footer } from './components/layout/Footer';

import { HomePage } from './pages/HomePage';
import { BusinessPage } from './pages/BusinessPage';
import { CatalogPage } from './pages/CatalogPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { SectorPage } from './pages/SectorPage';
import { AboutPage } from './pages/AboutPage';
import { MachineryPage } from './pages/MachineryPage';
import { ServicesPage } from './pages/ServicesPage';
import { ClientsPage } from './pages/ClientsPage';
import { ContactPage } from './pages/ContactPage';

export function App() {
  return (
    <BrowserRouter>
      <ModeProvider>
        <QuoteProvider>
          <ScrollToTop />
          <div className="min-h-screen flex flex-col bg-white">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/business" element={<BusinessPage />} />
                <Route path="/products" element={<CatalogPage />} />
                <Route path="/category/:slug" element={<CatalogPage />} />
                <Route path="/product/:slug" element={<ProductDetailPage />} />
                <Route path="/solutions/:sector" element={<SectorPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/machinery" element={<MachineryPage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/clients" element={<ClientsPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<HomePage />} />
              </Routes>
            </main>
            <Footer />
            <QuoteDrawer />
          </div>
        </QuoteProvider>
      </ModeProvider>
    </BrowserRouter>
  );
}

export default App;
