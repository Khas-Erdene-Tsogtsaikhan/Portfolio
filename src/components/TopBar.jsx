import { useState, useEffect } from 'react';

const TopBar = ({ theme, onToggleTheme, linkedinUrl, githubUrl, resumeUrl }) => {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="top-bar">
      <div className="clock">{time}</div>
      <div className="topbar-line" />
      <div className="pill-buttons">
        <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" className="pill-button">LINKEDIN</a>
        <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="pill-button">GITHUB</a>
        <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="pill-button">RESUME</a>
        <button className="pill-button theme-pill" onClick={onToggleTheme}>
          <span className="theme-icon" aria-hidden="true">
            {theme === "dark" ? "☾" : "☀"}
          </span>
          {theme === "dark" ? "DARK" : "LIGHT"}
        </button>
      </div>
    </div>
  );
};

export default TopBar;