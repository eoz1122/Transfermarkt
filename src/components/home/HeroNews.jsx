import React from 'react';
import { topNews } from '../../data/mockData';
import { MessageSquare } from 'lucide-react';
import './HeroNews.css';

const HeroNews = () => {
    const mainNews = topNews[0];
    const sideNews = topNews.slice(1, 3);

    return (
        <div className="hero-news">
            <div className="news-main">
                <a href="#" className="news-card main-card">
                    <div className="news-image-wrapper">
                        <img src={mainNews.imageUrl} alt={mainNews.title} className="news-image" />
                        <div className="news-overlay"></div>
                    </div>
                    <div className="news-content">
                        <span className="news-subtitle">{mainNews.subtitle}</span>
                        <h2 className="news-title">{mainNews.title}</h2>
                        <div className="news-meta">
                            <span>{mainNews.date}</span>
                            <span className="news-comments">
                                <MessageSquare size={14} /> {mainNews.comments}
                            </span>
                        </div>
                    </div>
                </a>
            </div>

            <div className="news-side">
                {sideNews.map(news => (
                    <a href="#" key={news.id} className="news-card side-card">
                        <div className="news-image-wrapper">
                            <img src={news.imageUrl} alt={news.title} className="news-image" />
                            <div className="news-overlay light"></div>
                        </div>
                        <div className="news-content">
                            <span className="news-subtitle">{news.subtitle}</span>
                            <h3 className="news-title-small">{news.title}</h3>
                        </div>
                    </a>
                ))}
            </div>
        </div>
    );
};

export default HeroNews;
