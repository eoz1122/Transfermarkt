import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">

                    <div className="footer-about">
                        <img
                            src="https://tmssl.akamaized.net/images/tm_logo.svg"
                            alt="Transfermarkt"
                            height="30"
                            className="footer-logo"
                        />
                        <p className="footer-text">
                            Transfermarkt, futbol dünyasının küresel çapta önde gelen bilgi kaynağıdır.
                            Oyuncu piyasa değerleri, transferler, söylentiler ve istatistiklerle futbolu
                            daha yakından takip edin.
                        </p>
                    </div>

                    <div className="footer-links-col">
                        <h4 className="footer-heading">Transfermarkt</h4>
                        <ul className="footer-links">
                            <li><a href="#">Hakkımızda</a></li>
                            <li><a href="#">Künye</a></li>
                            <li><a href="#">Veri gizliliği</a></li>
                            <li><a href="#">Gizlilik Ayarları</a></li>
                            <li><a href="#">Kullanım Şartları</a></li>
                            <li><a href="#">TM ekibi</a></li>
                        </ul>
                    </div>

                    <div className="footer-links-col">
                        <h4 className="footer-heading">Sosyal Medya</h4>
                        <ul className="footer-links">
                            <li><a href="#">Twitter</a></li>
                            <li><a href="#">Instagram</a></li>
                            <li><a href="#">Facebook</a></li>
                            <li><a href="#">YouTube</a></li>
                            <li><a href="#">Twitch</a></li>
                        </ul>
                    </div>

                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Transfermarkt. Tüm hakları saklıdır.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
