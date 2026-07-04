import React from 'react';
import './App.css';
import './auth-cart.css';

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Services from './components/Services.jsx';
import Gallery from './components/Gallery.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import SignUp from './components/SignUp.jsx';
import Login from './components/Login.jsx';
import ProtectedRoute from './components/protectedroute.jsx';

import { CartProvider } from './context/CartContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <div className="App">
            <Header />

            <main>
              <Routes>

                {/* HOME PAGE */}
                <Route
                  path="/"
                  element={
                    <>
                      <Hero />

                      <section className="welcome">
                        <div className="welcome-content">
                          <h2>Joy looks good on healthy hair 😍</h2>

                          <p>
                            Natural twists that protect, grow, and glow because
                            your crown deserves gentle care and confident style 🌸
                          </p>

                          <ul className="welcome-list">
                            <li>✔️ Low manipulation</li>
                            <li>✔️ Moisture retention</li>
                            <li>✔️ Timeless natural beauty</li>
                          </ul>

                          <div className="welcome-book">
                            <span>✨ Book now with MiAbbie Natural Hair Care</span>
                            <br />
                            <span>📍 Kampala | Mobile & ready to travel</span>
                            <br />

                            <a
                              className="welcome-link"
                              href="https://wa.me/256758919919?text=Hello%20MiAbbie%20Natural%20Hairstyling!%20I%20would%20like%20to%20book%20an%20appointment."
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              💬 Book via WhatsApp
                            </a>
                          </div>
                        </div>
                      </section>

                      <section className="hero">
                        <div className="hero-moving-gallery">
                          <div className="gallery-track">
                            <div className="gallery-track">
  <img src={`${import.meta.env.BASE_URL}images/swa1.png`} alt="Twist 1" />
  <img src={`${import.meta.env.BASE_URL}images/swa3.png`} alt="Twist 2" />
  <img src={`${import.meta.env.BASE_URL}images/swa5.png`} alt="Twist 3" />
  <img src={`${import.meta.env.BASE_URL}images/saw14.png`} alt="Twist 4" />
  <img src={`${import.meta.env.BASE_URL}images/saw15.png`} alt="Twist 5" />
  <img src={`${import.meta.env.BASE_URL}images/swa9.png`} alt="Twist 6" />
  <img src={`${import.meta.env.BASE_URL}images/12.png`} alt="Twist 7" />
  <img src={`${import.meta.env.BASE_URL}images/swwa6.png`} alt="Twist 8" />
  <img src={`${import.meta.env.BASE_URL}images/swwa7.png`} alt="Twist 9" />
  <img src={`${import.meta.env.BASE_URL}images/swa11.png`} alt="Twist 10" />
  <img src={`${import.meta.env.BASE_URL}images/swa1.png`} alt="Twist 11" />
  <img src={`${import.meta.env.BASE_URL}images/swwa5.png`} alt="Twist 12" />
  <img src={`${import.meta.env.BASE_URL}images/12.png`} alt="Twist 13" />
  <img src={`${import.meta.env.BASE_URL}images/swwa6.png`} alt="Twist 14" />
  <img src={`${import.meta.env.BASE_URL}images/swwa7.png`} alt="Twist 15" />
  <img src={`${import.meta.env.BASE_URL}images/swa11.png`} alt="Twist 16" />
  <img src={`${import.meta.env.BASE_URL}images/swa1.png`} alt="Twist 17" />
  <img src={`${import.meta.env.BASE_URL}images/swwa5.png`} alt="Twist 18" />
</div>
                          </div>
                        </div>

                        <div className="hero-inner">
                          <div className="hero-content">
                            <h1 className="hero-title">
                              MiAbbie Natural Hairstyling
                            </h1>

                            <p className="hero-sub">
                              Crown maintenance, redefined.
                            </p>
                          </div>
                        </div>
                      </section>
                    </>
                  }
                />

                {/* PROTECTED ROUTES */}

                <Route
                  path="/services"
                  element={
                    <ProtectedRoute>
                      <Services />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/gallery"
                  element={
                    <ProtectedRoute>
                      <Gallery />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/contact"
                  element={
                    <ProtectedRoute>
                      <Contact />
                    </ProtectedRoute>
                  }
                />

                {/* PUBLIC ROUTES */}

                <Route path="/signup" element={<SignUp />} />
                <Route path="/login" element={<Login />} />

                {/* 404 PAGE */}

                <Route
                  path="*"
                  element={
                    <section className="not-found-welcome">
                      <div className="welcome-overlay">
                        <h1>Your Crown is in the Right Place ✨</h1>

                        <p>
                          Whether you're looking for protective styles or deep
                          moisture care,
                          <strong> MiAbbie Natural Hairstyling </strong>
                          is here to help your natural hair thrive.
                        </p>

                        <div className="cta-box">
                          <h3>Ready for a transformation?</h3>

                          <a href="/" className="btn-home">
                            Explore Our Styles
                          </a>

                          <a href="/login" className="btn-contact">
                            Login to Continue
                          </a>
                        </div>
                      </div>
                    </section>
                  }
                />

              </Routes>
            </main>

            <Footer />
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;