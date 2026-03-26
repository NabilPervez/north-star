import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { apps } from '../apps';

export default function AppViewer() {
  const { appId } = useParams();
  const navigate = useNavigate();

  const currentApp = apps.find(a => a.id === appId);

  if (!currentApp) {
    return (
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h2>App not found</h2>
        <button className="btn-primary" onClick={() => navigate('/')}>Return Home</button>
      </div>
    );
  }

  return (
    <div className="viewer-container animate-fade-in">
      <div className="viewer-header">
        <button 
          className="back-btn" 
          onClick={() => navigate(-1)}
          aria-label="Back to Hub"
        >
          <ArrowLeft size={20} style={{ marginRight: '4px' }}/> Hub
        </button>
        <span className="viewer-title">{currentApp.title}</span>
        <a 
          href={currentApp.url} 
          target="_blank" 
          rel="noreferrer" 
          className="back-btn" 
          style={{ padding: '8px', borderRadius: '50%' }}
          aria-label="Open in external browser"
        >
          <ExternalLink size={20} />
        </a>
      </div>
      <div className="iframe-wrapper">
        <iframe
          src={currentApp.url}
          title={currentApp.title}
          allow="geolocation; microphone; camera; midi; vr; accelerometer; gyroscope; payment; ambient-light-sensor; encrypted-media; usb"
          sandbox="allow-forms allow-modals allow-popups allow-presentation allow-same-origin allow-scripts allow-downloads"
        />
      </div>
    </div>
  );
}
