import { useState } from 'react';
import { Compass, ShieldCheck, Download } from 'lucide-react';

export default function Onboarding({ onFinish }) {
  const [slide, setSlide] = useState(0);

  const slides = [
    {
      title: "Welcome to North Star",
      desc: "Your digital ecosystem for Deen and productivity. One place for all your spiritual and life goals.",
      icon: <Compass size={120} strokeWidth={1.5} />
    },
    {
      title: "100% Private",
      desc: "No accounts, no tracking. Your data stays strictly on your device as a Sadaqah Jariyah.",
      icon: <ShieldCheck size={120} strokeWidth={1.5} />
    },
    {
      title: "Install for Best Experience",
      desc: "Add North Star to your home screen for instant access to the entire suite of 9 tools offline.",
      icon: <Download size={120} strokeWidth={1.5} />
    }
  ];

  const handleNext = () => {
    if (slide < slides.length - 1) {
      setSlide(s => s + 1);
    } else {
      onFinish();
    }
  };

  return (
    <div className="onboarding-overlay">
      <div 
        key={slide} 
        className="onboarding-slide"
      >
        <div className="onboarding-icon">
          {slides[slide].icon}
        </div>
        <h1 className="onboarding-title">{slides[slide].title}</h1>
        <p className="onboarding-desc">{slides[slide].desc}</p>
        
        <button onClick={handleNext} className="btn-primary">
          {slide === slides.length - 1 ? "Enter North Star" : "Continue"}
        </button>

        <div className="dots-container">
          {slides.map((_, i) => (
            <div 
              key={i} 
              className={`dot ${i === slide ? 'active' : ''}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
