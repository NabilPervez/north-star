import { useState, useEffect } from 'react';
import { Moon, Shield, ExternalLink, RefreshCw } from 'lucide-react';

export default function Settings() {
  const [theme, setTheme] = useState(localStorage.getItem('ns_theme') || 'light');

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('ns_theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const hasPWAUpdate = false; // Could integrate with vite-plugin-pwa update prompt

  return (
    <div className="animate-fade-in settings-page">
      <header style={{ marginBottom: '24px' }}>
        <h1 className="greeting">Settings</h1>
      </header>

      <div className="settings-card">
        <div className="settings-row">
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <Moon className="settings-icon" size={24} />
            <div className="settings-info">
              <h4 className="settings-title">Dark Mode</h4>
              <p className="settings-desc">Easier on the eyes for night reflections.</p>
            </div>
          </div>
          <button 
            className={`toggle-switch ${theme === 'dark' ? 'active' : ''}`}
            onClick={toggleTheme}
            aria-label="Toggle Dark Mode"
          >
            <div className="toggle-handle"></div>
          </button>
        </div>

        <div className="settings-row">
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <Shield className="settings-icon" size={24} />
            <div className="settings-info">
              <h4 className="settings-title">Storage & Privacy</h4>
              <p className="settings-desc">All app data is saved independently and securely on your device.</p>
            </div>
          </div>
        </div>

        {hasPWAUpdate && (
          <div className="settings-row">
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <RefreshCw className="settings-icon" size={24} />
              <div className="settings-info">
                <h4 className="settings-title">App Update Available</h4>
                <p className="settings-desc">A new version of North Star is ready.</p>
              </div>
            </div>
            <button className="btn-primary" style={{ padding: '8px 16px', fontSize: '14px', width: 'auto' }}>
              Update
            </button>
          </div>
        )}
      </div>

      <div className="settings-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        <h3 style={{ marginBottom: '8px' }}>Support the Developer</h3>
        <p className="settings-desc" style={{ marginBottom: '16px' }}>North Star is a free project. If it has benefited you, consider supporting the continued development.</p>
        <a 
          href="https://buy.stripe.com/cNi9AU8TD3IQgiW5Sa6EU01" 
          target="_blank" 
          rel="noreferrer"
          className="support-btn"
          style={{ width: '100%', maxWidth: '250px', marginBottom: '12px' }}
        >
          <ExternalLink size={18} />
          <span>Donate</span>
        </a>
        <a 
          href="http://nabilpervez.com/" 
          target="_blank" 
          rel="noreferrer"
          className="support-btn"
          style={{ width: '100%', maxWidth: '250px', marginBottom: '12px' }}
        >
          <ExternalLink size={18} />
          <span>Who Is The Developer</span>
        </a>
        <a 
          href="https://nabilpervezconsulting.com/" 
          target="_blank" 
          rel="noreferrer"
          className="support-btn"
          style={{ width: '100%', maxWidth: '250px', marginBottom: '12px' }}
        >
          <ExternalLink size={18} />
          <span>Get Consulting</span>
        </a>
        <a 
          href="https://nabilpervezconsulting.com/offer" 
          target="_blank" 
          rel="noreferrer"
          className="support-btn"
          style={{ width: '100%', maxWidth: '250px', marginBottom: '12px' }}
        >
          <ExternalLink size={18} />
          <span>Get A Logo + Website</span>
        </a>
      </div>
      
      <div style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '32px' }}>
        <p>North Star PWA Hub v1.0</p>
        <p>Built by <a href="https://nabilpervezconsulting.com/" target="_blank" rel="noreferrer" style={{ color: 'var(--primary)', textDecoration: 'underline' }}>Nabil Pervez Consulting (NPC)</a></p>
      </div>
    </div>
  );
}
