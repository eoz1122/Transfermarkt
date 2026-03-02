import React from 'react';
import './Navbar.css';

const Navbar = () => {
    const navItems = [
        { label: 'Haberler', href: '#' },
        { label: 'Transferler & Söylentiler', href: '#' },
        { label: 'Piyasa Değerleri', href: '#' },
        { label: 'Müsabakalar', href: '#' },
        { label: 'Forumlar', href: '#' },
        { label: 'Benim TM', href: '#' },
        { label: 'Canlı', href: '#' }
    ];

    return (
        <nav className="navbar">
            <div className="container">
                <ul className="navbar-list">
                    {navItems.map((item, index) => (
                        <li key={index} className="navbar-item">
                            <a href={item.href} className="navbar-link">
                                {item.label}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
