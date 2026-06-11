import "./App.css";
import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/about";
import Plans from "./components/plans"; 
import Features from "./components/Features";
import CTA from "./components/CTA";
import Contact from "./components/Contact";
import QuoteModal from "./components/QuoteModal.jsx";
import Footer from "./components/Footer";

function App() {
  const [showQuoteModal, setShowQuoteModal] = useState(false);

  function HomePage() {
    return (
      <>
        <Hero />
        <About />
        <Plans />
        <Features />
        <CTA onOpenQuote={() => setShowQuoteModal(true)} />
        <Contact />
        <Footer />
      </>
    );
  }

  return (
    <BrowserRouter>
      <Navbar onOpenQuote={() => setShowQuoteModal(true)} />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/plans" element={<Plans />} />
        <Route path="/features" element={<Features />} />
        <Route path="/cta" element={<CTA />} />
        <Route path="/footer" element={<Footer />} />
      </Routes>

      {/* Single shared QuoteModal */}
      <QuoteModal
        isOpen={showQuoteModal}
        onClose={() => setShowQuoteModal(false)}
      />
    </BrowserRouter>
  );
}

export default App;