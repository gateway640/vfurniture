import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ModeProvider } from './context/ModeContext';
import { QuoteProvider } from './context/QuoteContext';
import { ScrollToTop } from './components/common/ScrollToTop';
import { Navbar } from './components/layout/Navbar';
import { QuoteDrawer } from './components/layout/QuoteDrawer';
import { Footer } from './components/layout/Footer';
import { StickyLeftActions } from './components/layout/StickyLeftActions';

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
import { LocalLandingPage } from './pages/LocalLandingPage';
import { ConceptHubPage } from './pages/ConceptHubPage';
import { GuidesIndexPage } from './pages/GuidesIndexPage';
import { GuideDetailPage } from './pages/GuideDetailPage';

export function AppShell() {
  return (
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

              {/* Programmatic Local Intent SEO Pages */}
              <Route path="/furniture-in-vizag" element={<LocalLandingPage pageSlug="furniture-in-vizag" />} />
              <Route path="/steel-furniture-visakhapatnam" element={<LocalLandingPage pageSlug="steel-furniture-visakhapatnam" />} />
              <Route path="/office-furniture-vizag" element={<LocalLandingPage pageSlug="office-furniture-vizag" />} />
              <Route path="/institutional-furniture-visakhapatnam" element={<LocalLandingPage pageSlug="institutional-furniture-visakhapatnam" />} />
              <Route path="/furniture-near-gajuwaka-autonagar" element={<LocalLandingPage pageSlug="furniture-near-gajuwaka-autonagar" />} />
              <Route path="/furniture-mvp-colony-madhurawada-dwaraka-nagar" element={<LocalLandingPage pageSlug="furniture-mvp-colony-madhurawada-dwaraka-nagar" />} />

              {/* Concept & Space Hubs */}
              <Route path="/shop-by-space/:slug" element={<ConceptHubPage />} />
              <Route path="/collections/:slug" element={<ConceptHubPage />} />

              {/* Topical Authority & Buying Guides */}
              <Route path="/guides" element={<GuidesIndexPage />} />
              <Route path="/guides/:slug" element={<GuideDetailPage />} />

              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>
          <Footer />
          <StickyLeftActions />
          <QuoteDrawer />
        </div>
      </QuoteProvider>
    </ModeProvider>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
