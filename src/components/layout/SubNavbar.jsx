import React from 'react';
import { popularLeagues } from '../../data/mockData';
import './SubNavbar.css';

const SubNavbar = () => {
    return (
        <div className="sub-navbar">
            <div className="container sub-navbar-container">
                <ul className="league-list">
                    {popularLeagues.map(league => (
                        <li key={league.id} className="league-item">
                            <a href="#" className="league-link" title={league.name}>
                                <img
                                    src={league.logo}
                                    alt={league.name}
                                    className="league-logo"
                                    loading="lazy"
                                />
                            </a>
                        </li>
                    ))}
                </ul>
                <div className="sub-navbar-settings">
                    <button className="settings-btn">Tüm Müsabakalar</button>
                </div>
            </div>
        </div>
    );
};

export default SubNavbar;
