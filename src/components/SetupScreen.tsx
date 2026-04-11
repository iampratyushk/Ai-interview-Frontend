import React from 'react';
import { motion } from 'framer-motion';

interface SetupScreenProps {
  userData: { name: string; role: string; level: string };
  setUserData: (data: any) => void;
  resumeFile: File | null;
  setResumeFile: (file: File | null) => void;
  onStart: () => void;
}

const SetupScreen: React.FC<SetupScreenProps> = ({
  userData,
  setUserData,
  resumeFile,
  setResumeFile,
  onStart,
}) => {
  const roles = [
    'Select a role',
    "Laravel Developer",
    "Javascript Developer"
  ];

  const levels = ['Easy', 'Medium', 'Hard', 'Cracked'];

  return (
    <div className="setup-wrapper cp-font-body">
      {/* Background Decor */}
      <div className="setup-bg-decor grid-pattern"></div>

      {/* Header */}
      <header className="setup-header">
        <div className="setup-brand cp-font-headline">CyberPulse AI</div>

        <nav className="setup-nav cp-font-headline">
          <a className="setup-nav-link" href="#">Dashboard</a>
          <a className="setup-nav-link--active" href="#">Practice</a>
          <a className="setup-nav-link" href="#">History</a>
          <a className="setup-nav-link" href="#">Analysis</a>
        </nav>

        <div className="setup-header-actions">
          <button className="setup-profile-icon material-symbols-outlined">account_circle</button>
          <button onClick={onStart} className="btn-start-header cp-font-headline">
            Start Interview
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="setup-main">
        <div className="setup-content-grid">

          {/* Main Config Card (Left) */}
          <section className="setup-card-main">
            <div className="setup-card-header">
              <span className="setup-supertitle cp-font-headline">
                Simulation Protocol V2.4
              </span>
              <h1 className="setup-title cp-font-headline">
                Prepare for the <br />Future
              </h1>
              <p className="setup-subtitle">
                Configure your neural link parameters to begin the high-fidelity mock interview simulation.
              </p>
            </div>

            <form className="setup-form" onSubmit={(e) => e.preventDefault()}>
              {/* Name & Role Row */}
              <div className="setup-form-row">
                <div className="setup-form-group">
                  <label className="setup-label cp-font-headline">Full Name</label>
                  <input
                    type="text"
                    value={userData.name}
                    onChange={(e) => setUserData({ ...userData, name: e.target.value })}
                    className="setup-input"
                    placeholder="Enter your identity"
                  />
                </div>
                <div className="setup-form-group">
                  <label className="setup-label cp-font-headline">Target Role</label>
                  <div className="setup-select-wrapper">
                    <select
                      value={userData.role}
                      onChange={(e) => setUserData({ ...userData, role: e.target.value })}
                      className="setup-select"
                    >
                      {roles.map(role => <option key={role} value={role}>{role}</option>)}
                    </select>
                    <span className="setup-select-icon material-symbols-outlined">expand_more</span>
                  </div>
                </div>
              </div>

              {/* Resume Upload Section */}
              <div className="setup-form-group">
                <label className="setup-label cp-font-headline">Resume (PDF)</label>
                <input
                  type="file"
                  accept=".pdf"
                  className="hidden"
                  id="resume-upload-card"
                  onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
                  style={{ display: 'none' }}
                />
                <label htmlFor="resume-upload-card" className="setup-dropzone-label">
                  <div className="setup-dropzone-icon-bg">
                    <span className="setup-dropzone-icon material-symbols-outlined">upload_file</span>
                  </div>
                  <p className="setup-dropzone-text">
                    {resumeFile ? resumeFile.name : "Drop your dissertation here"}
                  </p>
                  <p className="setup-dropzone-subtext">Maximum encrypted file size: 12MB</p>
                </label>
              </div>

              {/* Intensity Section */}
              <div className="setup-form-group" style={{ gap: '1.25rem' }}>
                <label className="setup-label cp-font-headline">Interview Intensity</label>
                <div className="setup-intensity-grid">
                  {levels.map(l => {
                    const isActive = userData.level === l;
                    let barColor = "#23262c";
                    let textColor = "#74757a";

                    if (l === 'Easy' || l === 'Medium') {
                      barColor = isActive ? "#00fd87" : "rgba(0, 253, 135, 0.2)";
                      if (isActive) textColor = "#00fd87";
                    } else if (l === 'Hard') {
                      barColor = isActive ? "#ff716c" : "rgba(255, 113, 108, 0.2)";
                      if (isActive) textColor = "#ff716c";
                    } else if (l === 'Cracked') {
                      barColor = isActive ? "#ac89ff" : "rgba(172, 137, 255, 0.2)";
                      if (isActive) textColor = "#ac89ff";
                    }

                    return (
                      <button
                        key={l}
                        type="button"
                        onClick={() => setUserData({ ...userData, level: l })}
                        className={`setup-intensity-btn ${isActive ? 'is-active' : ''}`}
                      >
                        <span className="setup-intensity-label cp-font-headline" style={{ color: textColor }}>
                          {l}
                        </span>
                        <div className="setup-intensity-bar-bg">
                          <div className="setup-intensity-bar-fill" style={{ width: '100%', backgroundColor: barColor }}></div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="setup-form-actions">
                <button
                  onClick={onStart}
                  className="btn-begin-simulation cp-font-headline"
                >
                  Begin Simulation
                  <span className="material-symbols-outlined" style={{ fontSize: '22px' }}>bolt</span>
                </button>
              </div>
            </form>
          </section>

          {/* Right Cards Column */}
          <aside className="setup-aside">
            {/* Oracle Card */}
            <div className="setup-oracle-card">
              <div className="setup-oracle-header">
                <div className="setup-oracle-icon-bg">
                  <span className="setup-oracle-icon material-symbols-outlined">psychology</span>
                </div>
                <div>
                  <h3 className="setup-oracle-title cp-font-headline">The Synthetic Oracle</h3>
                  <p className="setup-oracle-status cp-font-headline">System Online</p>
                </div>
              </div>
              <p className="setup-oracle-text">
                "I will be your evaluator today. I've analyzed 4.2 million interview hours to ensure this simulation perfectly reflects current market standards."
              </p>
              <div className="setup-oracle-latency">
                <span className="setup-oracle-pulse"></span>
                <span className="setup-oracle-latency-text cp-font-headline">Latency: 14ms</span>
              </div>
            </div>

            {/* Simulation Preview Hud Card */}
            <div className="setup-preview-card group">
              <div className="setup-preview-card-inner">
                <img
                  className="setup-preview-img"
                  src="https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&q=80&w=2000"
                  alt="HUD Preview"
                />
                <div className="setup-preview-gradient"></div>
                <div className="setup-preview-content">
                  <h4 className="setup-preview-title cp-font-headline">Simulation Preview</h4>
                  <div className="setup-preview-stats">
                    <div className="setup-preview-stat-row border-b cp-font-headline">
                      <span>Scenario Depth</span>
                      <span className="setup-preview-stat-value">Level 4</span>
                    </div>
                    <div className="setup-preview-stat-row pt cp-font-headline">
                      <span>Tone Profile</span>
                      <span className="setup-preview-stat-value">Analytical</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Footer */}
      <footer className="setup-footer">
        <span className="setup-copyright cp-font-headline">
          © {new Date().getFullYear()} CYBERPULSE AI. THE SYNTHETIC ORACLE FRAMEWORK.
        </span>
        <nav className="setup-footer-nav cp-font-headline">
          <a href="#">Privacy Protocol</a>
          <a href="#">Terms of Service</a>
          <a href="#">AI Ethics</a>
          <a href="#">Support</a>
        </nav>
      </footer>
    </div>
  );
};

export default SetupScreen;
