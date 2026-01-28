import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Contact from './pages/Contact';
import Footer from './components/Footer';
import ValentineBackground from './components/ValentineBackground';

const AppContent = () => {
    const location = useLocation();

    // Determine background intensity based on route
    const getIntensity = () => {
        if (location.pathname === '/') return 'high';
        if (location.pathname === '/shop') return 'medium';
        return 'low';
    };

    return (
        <ValentineBackground intensity={getIntensity()}>
            <Navbar />
            <div style={{ paddingTop: '80px' }}>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/shop" element={<Shop />} />
                    <Route path="/contact" element={<Contact />} />
                </Routes>
            </div>
            <Footer />
        </ValentineBackground>
    );
};

function App() {
    return (
        <Router>
            <div style={{ color: 'var(--text-charcoal)' }}>
                <AppContent />
            </div>
        </Router>
    );
}

export default App;
