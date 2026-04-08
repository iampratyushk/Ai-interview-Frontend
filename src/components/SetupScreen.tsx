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
    "Senior AI Architect",
    "Cyber Security Lead",
    "Full Stack Developer",
    "Product Strategist",
    "Data Ethicist",
    "Laravel Developer",
    "Javascript Developer"
  ];

  const levels = ['Easy', 'Medium', 'Hard', 'Cracked'];

  return (
    <div className="bg-[#0c0e12] cp-font-body text-[#f6f6fc] selection:bg-[#00fd87] selection:text-[#0c0e12] min-h-screen flex flex-col relative overflow-x-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 grid-pattern opacity-30 pointer-events-none"></div>
      
      {/* Header */}
      <header className="relative z-50 w-full px-[80px] h-[100px] flex justify-between items-center bg-[#0c0e12]/80 backdrop-blur-md border-b border-white/[0.02]">
        <div className="text-[#00fd87] text-[24px] font-bold tracking-tight cp-font-headline shrink-0">CyberPulse AI</div>
        
        <nav className="flex gap-[48px] items-center cp-font-headline text-[13px] font-medium whitespace-nowrap">
          <a className="text-[#aaabb0] hover:text-[#f6f6fc] transition-colors" href="#">Dashboard</a>
          <a className="text-[#00fd87] relative py-2" href="#">
            Practice
            <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#00fd87] rounded-full"></span>
          </a>
          <a className="text-[#aaabb0] hover:text-[#f6f6fc] transition-colors" href="#">History</a>
          <a className="text-[#aaabb0] hover:text-[#f6f6fc] transition-colors" href="#">Analysis</a>
        </nav>

        <div className="flex items-center gap-[32px] shrink-0">
          <button className="material-symbols-outlined text-[#f6f6fc] hover:text-[#00fd87] transition-colors scale-125">account_circle</button>
          <button 
            onClick={onStart}
            className="bg-[#b5fac4] text-[#004621] px-[32px] py-[14px] rounded-[18px] cp-font-headline font-bold text-[13px] tracking-tight transition-all active:scale-95 hover:brightness-105 shadow-[0_4px_20px_rgba(181,250,196,0.1)]"
          >
            Start Interview
          </button>
        </div>
      </header>

      {/* Main Content: Centered Grid Layout */}
      <main className="flex-1 flex items-center justify-center py-[80px] px-[40px] relative">
        <div className="w-full max-w-[1320px] grid grid-cols-1 lg:grid-cols-2 gap-[80px] items-start">
          
          {/* Main Config Card (Left) */}
          <section className="surface-l1 rounded-[48px] p-[64px] shadow-2xl relative border border-white/[0.03]">
            <div className="mb-[64px]">
              <span className="text-[11px] cp-font-headline font-black text-[#00e3fd] tracking-[0.3em] uppercase mb-[16px] block">
                Simulation Protocol V2.4
              </span>
              <h1 className="cp-font-headline text-[56px] font-bold tracking-tight text-[#f6f6fc] leading-[1.05] mb-[32px]">
                Prepare for the <br/>Future
              </h1>
              <p className="text-[#aaabb0] text-[16px] font-light leading-relaxed max-w-[460px]">
                Configure your neural link parameters to begin the high-fidelity mock interview simulation.
              </p>
            </div>

            <form className="space-y-[64px]" onSubmit={(e) => e.preventDefault()}>
              {/* Name & Role Row */}
              <div className="grid grid-cols-2 gap-[32px]">
                <div className="space-y-[16px]">
                  <label className="text-[10px] cp-font-headline font-black text-[#74757a] tracking-[0.15em] uppercase">Full Name</label>
                  <input 
                    type="text"
                    value={userData.name}
                    onChange={(e) => setUserData({ ...userData, name: e.target.value })}
                    className="w-full bg-[#1b1f24] border-none rounded-[20px] px-[24px] py-[20px] text-[15px] text-[#f6f6fc] focus:ring-1 focus:ring-[#00fd87]/40 transition-all outline-none placeholder-[#32353a]" 
                    placeholder="Enter your identity"
                  />
                </div>
                <div className="space-y-[16px]">
                  <label className="text-[10px] cp-font-headline font-black text-[#74757a] tracking-[0.15em] uppercase">Target Role</label>
                  <div className="relative">
                    <select 
                      value={userData.role}
                      onChange={(e) => setUserData({ ...userData, role: e.target.value })}
                      className="w-full bg-[#1b1f24] border-none rounded-[20px] px-[24px] py-[20px] text-[15px] text-[#f6f6fc] appearance-none focus:ring-1 focus:ring-[#00fd87]/40 transition-all outline-none cursor-pointer"
                    >
                      {roles.map(role => <option key={role} value={role}>{role}</option>)}
                    </select>
                    <span className="material-symbols-outlined absolute right-[24px] top-1/2 -translate-y-1/2 pointer-events-none text-[#74757a]">expand_more</span>
                  </div>
                </div>
              </div>

              {/* Resume Upload Section */}
              <div className="space-y-[16px]">
                <label className="text-[10px] cp-font-headline font-black text-[#74757a] tracking-[0.15em] uppercase">Resume (PDF)</label>
                <input 
                  type="file" 
                  accept=".pdf"
                  className="hidden" 
                  id="resume-upload-card"
                  onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
                />
                <label 
                  htmlFor="resume-upload-card"
                  className="border-2 border-dashed border-[#23262c] rounded-[32px] p-[48px] flex flex-col items-center justify-center group hover:bg-white/[0.01] transition-all cursor-pointer"
                >
                  <div className="w-[56px] h-[56px] rounded-[18px] bg-[#00fd87]/5 flex items-center justify-center mb-[24px] group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-[#00fd87] text-[32px]">upload_file</span>
                  </div>
                  <p className="text-[16px] text-[#f6f6fc] font-bold text-center mb-[4px]">
                    {resumeFile ? resumeFile.name : "Drop your dissertation here"}
                  </p>
                  <p className="text-[11px] text-[#74757a] font-medium tracking-widest uppercase">Maximum encrypted file size: 12MB</p>
                </label>
              </div>

              {/* Intensity Section */}
              <div className="space-y-[24px]">
                <label className="text-[10px] cp-font-headline font-black text-[#74757a] tracking-[0.15em] uppercase">Interview Intensity</label>
                <div className="grid grid-cols-4 gap-[24px]">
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
                        className={`p-[24px] rounded-[28px] border transition-all flex flex-col items-center gap-[16px] ${
                          isActive 
                            ? 'bg-[#1b1f24] border-white/10 shadow-2xl scale-[1.05]'
                            : 'bg-transparent border-white/5 hover:border-white/10'
                        }`}
                      >
                        <span className={`text-[12px] cp-font-headline font-black tracking-widest uppercase transition-colors`} style={{ color: textColor }}>
                          {l}
                        </span>
                        <div className="w-[40px] h-[4px] rounded-full bg-[#23262c] relative overflow-hidden">
                          <div className="absolute top-0 left-0 h-full rounded-full transition-all duration-300" style={{ width: '100%', backgroundColor: barColor }}></div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-[40px]">
                <button 
                  onClick={onStart}
                  className="w-full bg-[#46e885] text-[#004621] py-[28px] rounded-[40px] cp-font-headline font-bold text-[20px] tracking-tight flex items-center justify-center gap-[16px] hover:brightness-105 transition-all active:scale-[0.98] shadow-[0_20px_60px_rgba(70,232,133,0.15)]"
                >
                  Begin Simulation
                  <span className="material-symbols-outlined text-[24px]">bolt</span>
                </button>
              </div>
            </form>
          </section>

          {/* Right Cards Column */}
          <aside className="space-y-[48px] lg:pl-[48px] mt-[48px] lg:mt-0">
            {/* Oracle Card */}
            <div className="surface-l1 p-[48px] rounded-[48px] border border-white/[0.03] shadow-xl">
              <div className="flex items-center gap-[24px] mb-[32px]">
                <div className="w-[64px] h-[64px] rounded-[24px] bg-[#00e3fd]/5 flex items-center justify-center">
                  <span className="material-symbols-outlined text-[#00e3fd] text-[32px]" style={{ fontVariationSettings: "'FILL' 1" }}>psychology</span>
                </div>
                <div>
                  <h3 className="cp-font-headline font-bold text-[20px] text-[#f6f6fc]">The Synthetic Oracle</h3>
                  <p className="text-[11px] cp-font-headline font-black text-[#00e3fd] tracking-[0.2em] uppercase">System Online</p>
                </div>
              </div>
              <p className="text-[16px] text-[#aaabb0] leading-relaxed italic mb-[40px] font-light">
                "I will be your evaluator today. I've analyzed 4.2 million interview hours to ensure this simulation perfectly reflects current market standards."
              </p>
              <div className="flex items-center gap-[12px]">
                <span className="w-[10px] h-[10px] rounded-full bg-[#00fd87] animate-pulse"></span>
                <span className="text-[11px] cp-font-headline font-black text-[#74757a] uppercase tracking-widest">Latency: 14ms</span>
              </div>
            </div>

            {/* Simulation Preview Hud Card */}
            <div className="surface-l1 rounded-[48px] border border-white/[0.03] overflow-hidden shadow-xl group cursor-crosshair relative">
              <div className="relative h-[280px]">
                <img 
                  className="absolute inset-0 w-full h-full object-cover opacity-30 grayscale transition-all duration-1000 group-hover:scale-105 group-hover:opacity-40" 
                  src="https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&q=80&w=2000" 
                  alt="HUD Preview"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111318] via-transparent to-transparent"></div>
                <div className="absolute inset-x-[48px] bottom-[40px] z-10">
                  <h4 className="cp-font-headline font-bold text-[24px] text-[#f6f6fc] mb-[24px]">Simulation Preview</h4>
                  <div className="space-y-[12px]">
                    <div className="flex justify-between items-center text-[11px] cp-font-headline font-black text-[#74757a] uppercase pb-[8px] border-b border-white/5">
                      <span>Scenario Depth</span>
                      <span className="text-[#f6f6fc]">Level 4</span>
                    </div>
                    <div className="flex justify-between items-center text-[11px] cp-font-headline font-black text-[#74757a] uppercase pt-[4px]">
                      <span>Tone Profile</span>
                      <span className="text-[#f6f6fc]">Analytical</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-50 w-full px-[80px] py-[64px] flex justify-between items-end bg-[#0c0e12] border-t border-white/[0.02]">
        <span className="text-[11px] cp-font-headline font-black text-[#32353a] tracking-[0.3em] uppercase">
          © 2024 CYBERPULSE AI. THE SYNTHETIC ORACLE FRAMEWORK.
        </span>
        <nav className="flex gap-[48px] cp-font-headline text-[11px] font-black text-[#32353a] tracking-widest uppercase">
          <a className="hover:text-[#00fd87] transition-colors" href="#">Privacy Protocol</a>
          <a className="hover:text-[#00fd87] transition-colors" href="#">Terms of Service</a>
          <a className="hover:text-[#00fd87] transition-colors" href="#">AI Ethics</a>
          <a className="hover:text-[#00fd87] transition-colors" href="#">Support</a>
        </nav>
      </footer>
    </div>
  );
};

export default SetupScreen;
