import React from 'react';
import { Search, User, LogIn, Menu } from 'lucide-react';
import './Header.css';

const Header = () => {
    return (
        <header className="header">
            <div className="container header-container">

                {/* Mobile menu toggle */}
                <button className="mobile-menu-btn" aria-label="Toggle menu">
                    <Menu size={24} />
                </button>

                {/* Logo */}
                <div className="header-logo">
                    <a href="/">
                        <img
                            src="https://tmssl.akamaized.net/images/tm_logo.svg"
                            alt="Transfermarkt"
                            height="40"
                        />
                    </a>
                </div>

                {/* Search Bar */}
                <div className="header-search">
                    <form className="search-form">
                        <input
                            type="text"
                            placeholder="Oyuncu, Kulüp, Müsabaka ara..."
                            className="search-input"
                        />
                        <button type="submit" className="search-btn">
                            <Search size={20} />
                        </button>
                    </form>
                </div>

                {/* User Actions */}
                <div className="header-actions">
                    <a href="#" className="action-link">
                        <LogIn size={20} />
                        <span className="action-text">Giriş Yap</span>
                    </a>
                    <a href="#" className="action-link action-icon-only">
                        <User size={24} />
                    </a>
                </div>

            </div>
        </header>
    );
};

export default Header;
