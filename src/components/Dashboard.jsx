import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, BookOpen, Mic, History, CheckSquare, Users, Heart, Clock, Zap } from 'lucide-react';
import { apps } from '../apps';

const IconMap = {
  BookOpen, Mic, History, CheckSquare, Users, Heart, Star, Clock, Zap
};

export default function Dashboard() {
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState(() => {
    return JSON.parse(localStorage.getItem('ns_favorites') || '[]');
  });

  const getHijriDate = () => {
    const formatter = new Intl.DateTimeFormat('en-u-ca-islamic', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
    return formatter.format(new Date());
  };

  const toggleFavorite = (e, appId) => {
    e.stopPropagation();
    let newFavs;
    if (favorites.includes(appId)) {
      newFavs = favorites.filter(id => id !== appId);
    } else {
      if (favorites.length >= 3) {
        newFavs = [...favorites.slice(1), appId]; // max 3, remove oldest
      } else {
        newFavs = [...favorites, appId];
      }
    }
    setFavorites(newFavs);
    localStorage.setItem('ns_favorites', JSON.stringify(newFavs));
  };

  return (
    <div className="animate-fade-in">
      <header className="header">
        <div>
          <h1 className="greeting">As-salamu alaykum</h1>
          <p className="date">{getHijriDate()}</p>
        </div>
      </header>

      <main className="dashboard">
        <div className="app-grid">
          {apps.map(app => {
            const IconComponent = IconMap[app.icon] || Star;
            const isFav = favorites.includes(app.id);
            
            return (
              <button 
                key={app.id} 
                className="app-card"
                onClick={() => navigate(`/app/${app.id}`)}
              >
                <button 
                  className={`favorite-btn ${isFav ? 'active' : ''}`}
                  onClick={(e) => toggleFavorite(e, app.id)}
                  aria-label="Toggle Favorite"
                >
                  <Star fill={isFav ? "currentColor" : "none"} size={16} />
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
      </main>
    </div>
  );
}
