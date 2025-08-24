import React, { useState } from 'react';
import './App.css';

function App() {
  // Add debug line and define API_URL inside the component
  console.log('API URL:', process.env.REACT_APP_API_URL);
  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

  // React state
  const [currentView, setCurrentView] = useState('main'); // 'main' or 'platforms'
  const [selectedTheme, setSelectedTheme] = useState('default');
  const [url, setUrl] = useState('');
  const [quality, setQuality] = useState('720p');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');

  // Theme configurations
  const themes = {
    default: { bg: '#0a0a0a', text: '#00ff88', accent: '#00cc70' },
    youtube: { bg: '#ff0000', text: '#fff', accent: '#c00' },
    instagram: { bg: '#E1306C', text: '#fff', accent: '#F77737' },
    facebook: { bg: '#1877F2', text: '#fff', accent: '#145dbf' },
    tiktok: { bg: '#000', text: '#fff', accent: '#69C9D0' },
    twitter: { bg: '#1DA1F2', text: '#fff', accent: '#0d95e8' },
    vimeo: { bg: '#1AB7EA', text: '#fff', accent: '#139ad6' }
  };

  // Apply theme to document
  React.useEffect(() => {
    const theme = themes[selectedTheme];
    document.documentElement.style.setProperty('--bg-color', theme.bg);
    document.documentElement.style.setProperty('--text-color', theme.text);
    document.documentElement.style.setProperty('--accent-color', theme.accent);
  }, [selectedTheme]);

  // Download function
  const downloadVideo = async () => {
    if (!url.trim()) {
      setStatus('Please enter a video URL');
      return;
    }

    setLoading(true);
    setStatus('Processing...');

    try {
      const formData = new FormData();
      formData.append('url', url);
      formData.append('quality', quality);

      console.log('Making request to:', `${API_URL}/download`);

      const response = await fetch(`${API_URL}/download`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Download failed: ${response.status}`);
      }

      const blob = await response.blob();
      const downloadUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = downloadUrl;
      a.download = `video_${quality}_${Date.now()}.mp4`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(downloadUrl);

      setStatus('Download completed!');
    } catch (error) {
      console.error('Download error:', error);
      setStatus('Download failed: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App" style={{ backgroundColor: themes[selectedTheme].bg, color: themes[selectedTheme].text }}>
      <header className="header">
        <div className="logo">
          <i className="fas fa-video"></i>
          <span>VIDEO DOWNLOADER & TRIMMER</span>
        </div>
      </header>

      {/* Conditional rendering instead of DOM manipulation */}
      {currentView === 'main' ? (
        // Main Section
        <main className="main-content">
          <section className="hero">
            <div className="hero-content">
              <div className="hero-text">
                <p className="hero-subtitle">Next-Gen Video Tool</p>
                <h1 className="hero-title">DOWNLOAD<br />& TRIM<br />VIDEOS</h1>
                <p className="hero-description">
                  The most advanced video downloader and trimmer. Support for 50+
                  platforms with lightning-fast processing, premium quality downloads,
                  and precise trimming capabilities all in one powerful tool.
                </p>
                <div className="hero-stats">
                  <div className="stat-item">
                    <span className="stat-number">50+</span>
                    <span className="stat-label">Platforms</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">4K</span>
                    <span className="stat-label">Max Quality</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">∞</span>
                    <span className="stat-label">Downloads</span>
                  </div>
                </div>
              </div>
              <div className="download-section">
                <div className="download-card">
                  <h3 className="card-title">Download & Trim</h3>
                  <input
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="Paste your video URL here"
                    className="url-input"
                  />
                  <div className="quality-grid">
                    {['720p', '1080p', '4k', 'audio'].map((q) => (
                      <div
                        key={q}
                        className={`quality-option ${quality === q ? 'active' : ''}`}
                        onClick={() => setQuality(q)}
                      >
                        {q === 'audio' ? 'Audio Only' : `${q.toUpperCase()} ${q === '4k' ? 'UHD' : q === '1080p' ? 'FHD' : 'HD'}`}
                      </div>
                    ))}
                  </div>
                  <button 
                    onClick={downloadVideo} 
                    disabled={loading}
                    className="download-btn"
                  >
                    <i className={`fas ${loading ? 'fa-spinner fa-spin' : 'fa-download'}`}></i>
                    {loading ? 'Processing...' : 'Process Video'}
                  </button>
                  {status && <div className="download-status">{status}</div>}
                </div>
              </div>
            </div>
            <button 
              onClick={() => setCurrentView('platforms')}
              className="nav-arrow"
            >
              &#8595;
            </button>
          </section>
        </main>
      ) : (
        // Platforms Section
        <section className="platforms-section">
          <button 
            onClick={() => setCurrentView('main')}
            className="nav-arrow"
          >
            &#8593;
          </button>
          <div className="platforms-label">Choose a platform to switch theme:</div>
          <div className="platforms-grid">
            {Object.keys(themes).map((theme) => (
              <button
                key={theme}
                className={`platform-btn ${selectedTheme === theme ? 'active' : ''}`}
                onClick={() => setSelectedTheme(theme)}
              >
                {theme === 'default' ? 'Default' : <i className={`fab fa-${theme}`}></i>}
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default App;
