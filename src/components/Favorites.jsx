import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, BookOpen, Mic, History, CheckSquare, Users, Heart, Clock, Zap } from 'lucide-react';
import { apps } from '../apps';

const IconMap = {
  BookOpen, Mic, History, CheckSquare, Users, Heart, Star, Clock, Zap
};

export default function Favorites() {
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState(() => {
    return JSON.parse(localStorage.getItem('ns_favorites') || '[]');
  });

  const toggleFavorite = (e, appId) => {
    e.stopPropagation();
    let newFavs;
    if (favorites.includes(appId)) {
      newFavs = favorites.filter(id => id !== appId);
    } else {
      newFavs = [...favorites, appId];
    }
    setFavorites(newFavs);
    localStorage.setItem('ns_favorites', JSON.stringify(newFavs));
  };

  const favoriteApps = apps.filter(app => favorites.includes(app.id));

  return (
    <div className="animate-fade-in">
      <header className="header">
        <h1 className="greeting">Favorites</h1>
      </header>

      <main className="dashboard">
        {favoriteApps.length === 0 ? (
          <div style={{ textAlign: 'center', marginTop: '40px', color: 'var(--text-muted)' }}>
            <Star size={48} style={{ marginBottom: '16px', opacity: 0.5 }} />
            <p>You haven't favored any apps yet.</p>
            <p>Star your top tools on the Apps page!</p>
          </div>
        ) : (
          <div className="app-grid">
            {favoriteApps.map(app => {
              const IconComponent = IconMap[app.icon] || Star;
              
              return (
                <button 
                  key={app.id} 
                  className="app-card"
                  onClick={() => navigate(`/app/${app.id}`)}
                >
                  <button 
                    className="favorite-btn active"
                    onClick={(e) => toggleFavorite(e, app.id)}
                    aria-label="Remove Favorite"
                  >
                    <Star fill="currentColor" size={16} />
                  </button>
                  <div className={`app-icon ${app.gradient}`}>
                    <IconComponent size={28} />
                  </div>
                  <h3 className="app-title">{app.title}</h3>
                  <p className="app-subtitle">{app.subtitle}</p>
                </button>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
