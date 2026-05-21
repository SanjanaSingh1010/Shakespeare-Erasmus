import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const TEAM_MEMBERS = [
  { id: 1, name: 'Sanjana Singh', country: 'India', flag: 'https://flagcdn.com/w40/in.png', role: '[Update Role Here]', avatar: '', thought: '[Update Thought/Quote about developing the product here]' },
  { id: 2, name: 'Sharon Chepkemoi', country: 'Kenya', flag: 'https://flagcdn.com/w40/ke.png', role: '[Update Role Here]', avatar: '', thought: '[Update Thought/Quote about developing the product here]' },
  { id: 3, name: 'Drina Musili', country: 'Kenya', flag: 'https://flagcdn.com/w40/ke.png', role: '[Update Role Here]', avatar: '', thought: '[Update Thought/Quote about developing the product here]' },
  { id: 4, name: 'Isaac Mudave', country: 'Kenya', flag: 'https://flagcdn.com/w40/ke.png', role: '[Update Role Here]', avatar: '', thought: '[Update Thought/Quote about developing the product here]' },
  { id: 5, name: 'Mutai Kevin Kiprop', country: 'Kenya', flag: 'https://flagcdn.com/w40/ke.png', role: '[Update Role Here]', avatar: '', thought: '[Update Thought/Quote about developing the product here]' },
  { id: 6, name: 'Gloria Kihuria', country: 'Kenya', flag: 'https://flagcdn.com/w40/ke.png', role: '[Update Role Here]', avatar: '', thought: '[Update Thought/Quote about developing the product here]' },
  { id: 7, name: 'Sandra Mkanyi', country: 'Kenya', flag: 'https://flagcdn.com/w40/ke.png', role: '[Update Role Here]', avatar: '', thought: '[Update Thought/Quote about developing the product here]' },
  { id: 8, name: 'Nzanzu kataka Biche', country: 'Kenya', flag: 'https://flagcdn.com/w40/ke.png', role: '[Update Role Here]', avatar: '', thought: '[Update Thought/Quote about developing the product here]' },
  { id: 9, name: 'Aksanti bahirire actif', country: 'Kenya', flag: 'https://flagcdn.com/w40/ke.png', role: '[Update Role Here]', avatar: '', thought: '[Update Thought/Quote about developing the product here]' },
];

export default function BehindTheCurtain() {
  const navigate = useNavigate();
  const [selectedDeveloper, setSelectedDeveloper] = useState(null);

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col items-center pb-24"
      style={{ background: 'linear-gradient(to bottom, #1c0f1a 0%, #000000 100%)', color: '#f4dcec' }}>
      
      {/* Background Ambience: Cinematic Nocturne */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {/* Stage Lights (Neon Magenta) */}
        <div className="absolute -top-32 right-[-10%] w-[800px] h-[800px] rounded-full mix-blend-screen"
          style={{ background: 'radial-gradient(circle, rgba(255,0,255,0.06) 0%, transparent 70%)', filter: 'blur(100px)' }} />
        {/* Soft Glow (Muted Gold) */}
        <div className="absolute bottom-[-20%] left-[-10%] w-[1000px] h-[1000px] rounded-full mix-blend-screen"
          style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.04) 0%, transparent 70%)', filter: 'blur(120px)' }} />
        
        {/* Stardust Particles */}
        <div className="absolute inset-0 opacity-[0.2]"
          style={{ backgroundImage: 'radial-gradient(circle at center, #d4af37 1px, transparent 1px)', backgroundSize: '48px 48px', backgroundPosition: '0 0' }} />
        <div className="absolute inset-0 opacity-[0.1]"
          style={{ backgroundImage: 'radial-gradient(circle at center, #ffabf3 1.5px, transparent 1.5px)', backgroundSize: '76px 76px', backgroundPosition: '24px 24px' }} />
      </div>

      {/* Main Content */}
      <main className="relative z-10 w-full max-w-[1280px] mx-auto px-6 md:px-10 pt-24 md:pt-32 flex flex-col items-center">
        
        {/* Hero Section */}
        <header className="text-center mb-16 md:mb-24 flex flex-col items-center">
          <p className="font-sans text-xs font-bold tracking-[0.2em] uppercase mb-4" style={{ color: '#ffabf3' }}>
            The Architects
          </p>
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            Meet the Team
          </h1>
          <p className="font-sans text-base md:text-lg max-w-2xl mx-auto leading-relaxed" style={{ color: '#dcbed4' }}>
            Every grand performance relies on an unseen ensemble. These are the creators, developers, designers, and storytellers who brought the Shakespeare Erasmus experience to life from the shadows.
          </p>
        </header>

        {/* Team Grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-24">
          {TEAM_MEMBERS.map(member => (
            <div key={member.id} 
              onClick={() => setSelectedDeveloper(member)}
              className="relative group overflow-hidden rounded-xl p-5 flex items-center gap-4 cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(255,0,255,0.15)]"
              style={{ 
                background: 'rgba(28, 15, 26, 0.65)', 
                backdropFilter: 'blur(16px)',
                borderTop: '1px solid rgba(255,171,243,0.35)', 
                borderLeft: '1px solid rgba(255,171,243,0.15)',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
                borderRight: '1px solid rgba(255,255,255,0.05)',
              }}>
              
              {/* Avatar with Inner Glow */}
              <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 relative border border-transparent group-hover:border-[#ff00ff]/60 transition-colors duration-300 bg-[#1c0f1a] flex items-center justify-center">
                <div className="absolute inset-0 shadow-[inset_0_0_12px_rgba(255,0,255,0.4)] z-10 rounded-full mix-blend-screen pointer-events-none" />
                {member.avatar ? (
                  <img src={member.avatar} alt={member.name} className="w-full h-full object-cover scale-100 group-hover:scale-110 transition-transform duration-500" />
                ) : (
                  <span className="material-symbols-outlined text-white/30 text-2xl group-hover:text-[#ffabf3]/60 transition-colors">person</span>
                )}
              </div>
              
              {/* Details (Pre-Click) */}
              <div className="flex-1 min-w-0">
                <h3 className="font-serif text-xl font-bold text-white truncate group-hover:text-[#ffabf3] transition-colors duration-300">{member.name}</h3>
                <p className="font-sans text-[11px] font-bold uppercase tracking-[0.15em] mt-2 truncate flex items-center gap-2" style={{ color: '#d4af37' }}>
                  <img src={member.flag} alt={`${member.country} flag`} className="w-5 h-auto rounded-sm object-cover" />
                  {member.country}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Return Navigation */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center justify-center gap-3 px-8 py-4 rounded-full font-sans font-bold text-xs tracking-[0.15em] uppercase transition-all duration-300 hover:scale-105 active:scale-95 group"
          style={{ 
            background: 'rgba(28, 15, 26, 0.8)', 
            border: '1px solid rgba(255,171,243,0.5)', 
            color: '#ffabf3', 
            boxShadow: '0 0 25px rgba(255,0,255,0.15)' 
          }}>
          <span className="material-symbols-outlined text-sm group-hover:-translate-x-1 transition-transform">arrow_back</span>
          Return to Stage
        </button>

      </main>

      {/* Developer Details Modal */}
      {selectedDeveloper && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity" 
            onClick={() => setSelectedDeveloper(null)} 
          />
          <div className="relative w-full max-w-lg rounded-2xl p-8 sm:p-10 overflow-hidden animate-slide-up"
               style={{
                 background: 'rgba(28, 15, 26, 0.85)',
                 backdropFilter: 'blur(24px)',
                 borderTop: '1px solid rgba(255,171,243,0.4)',
                 borderLeft: '1px solid rgba(255,171,243,0.2)',
                 borderBottom: '1px solid rgba(255,255,255,0.1)',
                 borderRight: '1px solid rgba(255,255,255,0.1)',
                 boxShadow: '0 30px 80px rgba(255,0,255,0.2)'
               }}>
               
            {/* Ambient Modal Glow */}
            <div className="absolute -top-32 -left-32 w-[300px] h-[300px] bg-[#ff00ff]/10 rounded-full blur-[80px] pointer-events-none" />
            
            <button 
              onClick={() => setSelectedDeveloper(null)} 
              className="absolute top-5 right-5 text-white/40 hover:text-white transition-colors"
            >
              <span className="material-symbols-outlined">close</span>
            </button>

            <div className="flex flex-col items-center text-center relative z-10">
              {/* Modal Avatar */}
              <div className="w-24 h-24 rounded-full overflow-hidden mb-6 border border-[#ff00ff]/40 shadow-[0_0_25px_rgba(255,0,255,0.2)] bg-[#1c0f1a] flex items-center justify-center relative">
                 <div className="absolute inset-0 shadow-[inset_0_0_20px_rgba(255,0,255,0.4)] z-10 rounded-full pointer-events-none mix-blend-screen" />
                 {selectedDeveloper.avatar ? (
                   <img src={selectedDeveloper.avatar} alt={selectedDeveloper.name} className="w-full h-full object-cover" />
                 ) : (
                   <span className="material-symbols-outlined text-white/20 text-5xl">person</span>
                 )}
              </div>

              {/* Identity */}
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-2">{selectedDeveloper.name}</h2>
              <div className="flex flex-col items-center gap-2 mb-8">
                <p className="font-sans text-xs font-bold uppercase tracking-[0.2em]" style={{ color: '#ffabf3' }}>
                  {selectedDeveloper.role}
                </p>
                <div className="flex items-center gap-2 font-sans text-[11px] font-bold uppercase tracking-[0.15em]" style={{ color: '#d4af37' }}>
                  <img src={selectedDeveloper.flag} alt={`${selectedDeveloper.country} flag`} className="w-4 h-auto rounded-sm object-cover opacity-80" />
                  <span>{selectedDeveloper.country}</span>
                </div>
              </div>

              <div className="w-16 h-px bg-white/20 mb-8" />

              {/* Thought / Quote */}
              <div className="relative px-6">
                <span className="absolute -top-4 -left-2 text-5xl opacity-20 font-serif" style={{ color: '#d4af37' }}>&ldquo;</span>
                <p className="font-serif italic text-lg sm:text-xl leading-relaxed relative z-10" style={{ color: '#dcbed4' }}>
                  {selectedDeveloper.thought}
                </p>
                <span className="absolute -bottom-8 -right-2 text-5xl opacity-20 font-serif" style={{ color: '#d4af37' }}>&rdquo;</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
