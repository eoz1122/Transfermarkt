import React from 'react';
import { latestTransfers } from '../../data/mockData';
import './LatestTransfers.css';

const LatestTransfers = () => {
    return (
        <div className="widget latest-transfers">
            <div className="widget-header">
                Son Transferler
            </div>
            <div className="widget-content p-0">
                <div className="table-responsive">
                    <table className="transfer-table">
                        <thead>
                            <tr>
                                <th>Oyuncu</th>
                                <th>Ayrıldığı Kulüp</th>
                                <th>Yeni Kulübü</th>
                                <th className="text-right">Bonservis</th>
                            </tr>
                        </thead>
                        <tbody>
                            {latestTransfers.map(transfer => (
                                <tr key={transfer.id}>
                                    <td className="player-col">
                                        <div className="player-info">
                                            <img src={transfer.playerImg} alt={transfer.player} className="player-avatar" loading="lazy" />
                                            <div className="player-details">
                                                <span className="player-name">{transfer.player}</span>
                                                <span className="player-meta text-muted">{transfer.position} - {transfer.age} Yaş</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="club-col">
                                        <div className="club-info">
                                            <img src={transfer.fromClubLogo} alt={transfer.fromClub} className="club-logo-small" loading="lazy" />
                                            <span className="club-name">{transfer.fromClub}</span>
                                        </div>
                                    </td>
                                    <td className="club-col">
                                        <div className="club-info">
                                            <img src={transfer.toClubLogo} alt={transfer.toClub} className="club-logo-small" loading="lazy" />
                                            <span className="club-name">{transfer.toClub}</span>
                                        </div>
                                    </td>
                                    <td className="fee-col text-right">
                                        <span className="transfer-fee">{transfer.fee}</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="widget-footer">
                    <a href="#" className="view-all-link">Tüm transferleri gör</a>
                </div>
            </div>
        </div>
    );
};

export default LatestTransfers;
