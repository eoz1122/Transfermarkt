import React from 'react';
import { marketValueUpdates } from '../../data/mockData';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import './MarketValueUpdates.css';

const MarketValueUpdates = () => {
    return (
        <div className="widget market-values">
            <div className="widget-header">
                Piyasa Değerleri
            </div>
            <div className="widget-content p-0">
                <ul className="mv-list">
                    {marketValueUpdates.map(update => (
                        <li key={update.id} className="mv-item">
                            <div className="mv-player-info">
                                <img src={update.playerImg} alt={update.player} className="mv-player-avatar" loading="lazy" />
                                <div className="mv-player-details">
                                    <span className="mv-player-name">{update.player}</span>
                                    <img src={update.clubLogo} alt="Club" className="mv-club-logo" loading="lazy" />
                                </div>
                            </div>

                            <div className="mv-changes">
                                <div className="mv-old">{update.oldValue}</div>

                                <div className={`mv-new ${update.trend}`}>
                                    {update.trend === 'up' && <TrendingUp size={14} />}
                                    {update.trend === 'down' && <TrendingDown size={14} />}
                                    {update.trend === 'flat' && <Minus size={14} />}
                                    <span>{update.newValue}</span>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
                <div className="widget-footer">
                    <a href="#" className="view-all-link">Son güncellemeler</a>
                </div>
            </div>
        </div>
    );
};

export default MarketValueUpdates;
