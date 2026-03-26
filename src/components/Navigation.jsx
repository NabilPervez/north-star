import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Star, Settings } from 'lucide-react';

export default function Navigation() {
  const navigate = useNavigate();
  const location = useLocation();

  if (location.pathname.startsWith('/app/')) return null;

  return (
    <nav className="bottom-nav">
      <button 
        className={`nav-item ${location.pathname === '/' ? 'active' : ''}`}
        onClick={() => navigate('/')}
      >
        <Home size={24} />
        <span className="nav-label">Apps</span>
      </button>
      <button 
        className={`nav-item ${location.pathname === '/favorites' ? 'active' : ''}`}
        onClick={() => navigate('/favorites')}
      >
        <Star size={24} />
        <span className="nav-label">Favorites</span>
      </button>
      <button 
        className={`nav-item ${location.pathname === '/settings' ? 'active' : ''}`}
        onClick={() => navigate('/settings')}
      >
        <Settings size={24} />
        <span className="nav-label">Settings</span>
      </button>
    </nav>
  );
}
