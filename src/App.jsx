import React from 'react';
import './App.css';

// Layout components
import Header from './components/layout/Header';
import Navbar from './components/layout/Navbar';
import SubNavbar from './components/layout/SubNavbar';
import Footer from './components/layout/Footer';

// Home components
import HeroNews from './components/home/HeroNews';
import LatestTransfers from './components/home/LatestTransfers';
import MarketValueUpdates from './components/home/MarketValueUpdates';

function App() {
  return (
    <div className="app-layout">
      <Header />
      <Navbar />
      <SubNavbar />

      <main className="main-content container">
        <div className="home-grid">
          <div className="home-main-col">
            <HeroNews />
            <LatestTransfers />
          </div>

          <div className="home-sidebar-col">
            <MarketValueUpdates />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
