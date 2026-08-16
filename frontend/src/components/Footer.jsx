import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

/* ──────────────────────────────────────────
   Himalayan Snow Canvas
   Renders drifting snowflakes that float
   down and sway – blue/cyan tinted to match
   the website palette.
────────────────────────────────────────── */
const HimalayaSnow = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let animId;
    let W = canvas.offsetWidth;
    let H = canvas.offsetHeight;

    const resize = () => {
      W = canvas.offsetWidth;
      H = canvas.offsetHeight;
      canvas.width = W;
      canvas.height = H;
    };
    resize();
    window.addEventListener('resize', resize);

    // Create snowflakes
    const COUNT = 120;
    const flakes = Array.from({ length: COUNT }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 3 + 0.8,          // radius 0.8–3.8
      speed: Math.random() * 0.8 + 0.3,    // fall speed
      sway: Math.random() * 0.6 - 0.3,     // horizontal drift
      swayOffset: Math.random() * Math.PI * 2,
      opacity: Math.random() * 0.5 + 0.35, // 0.35–0.85
    }));

    let tick = 0;

    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      for (const f of flakes) {
        // Gentle sinusoidal horizontal sway
        const swayX = Math.sin(tick * 0.018 + f.swayOffset) * 1.4;

        f.x += f.sway + swayX * 0.25;
        f.y += f.speed;

        // Wrap around
        if (f.y > H + 4) { f.y = -4; f.x = Math.random() * W; }
        if (f.x > W + 4) { f.x = -4; }
        if (f.x < -4)    { f.x = W + 4; }

        // Draw with cyan-white gradient glow
        const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 2.2);
        grad.addColorStop(0, `rgba(220, 245, 255, ${f.opacity})`);
        grad.addColorStop(0.5, `rgba(180, 225, 240, ${f.opacity * 0.6})`);
        grad.addColorStop(1, `rgba(160, 210, 230, 0)`);

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r * 2.2, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        // Bright core dot
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r * 0.55, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${f.opacity * 0.9})`;
        ctx.fill();
      }

      tick++;
      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 3 }}
    />
  );
};

/* ──────────────────────────────────────────
   Main Footer Component
────────────────────────────────────────── */
const Footer = () => {
  const navigate = useNavigate();
  const [activeModal, setActiveModal] = useState(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <footer className="pt-24 pb-0 bg-white dark:bg-[#07090d] relative z-10 border-t-[3px] border-[#1a1a1a] dark:border-white/10 font-mono select-none transition-colors duration-300">
      <div className="max-w-[1400px] mx-auto px-8 flex flex-col xl:flex-row justify-between items-start xl:items-stretch gap-12 mb-16">
        
        {/* Light Blue Banner / Purple Glass in Dark */}
        <div className="w-full xl:w-[75%] bg-[#bde3fb] dark:bg-purple-950/20 rounded-[2rem] p-10 md:p-16 flex flex-col md:flex-row justify-between items-center relative overflow-hidden shadow-[8px_8px_0px_rgba(26,26,26,1)] dark:shadow-[8px_8px_0px_rgba(255,255,255,0.15)] border-[3px] border-[#1a1a1a] dark:border-purple-500/30 transition-all duration-300">
          {/* Grainy Noise Texture (simulated with CSS pattern) */}
          <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-overlay" style={{ backgroundImage: 'radial-gradient(#1a1a1a 1px, transparent 1px)', backgroundSize: '4px 4px' }} />

          <div className="w-full md:w-[60%] relative z-10">
            <h2 className="text-5xl md:text-[5.5rem] font-medium font-display leading-[1.1] text-[#1a1a1a] dark:text-white mb-6">
              Let's <span className="inline-block hover:scale-110 transition-transform cursor-pointer">🎯</span> host it.<br />
              <span className="italic">Or play it. Or win it.</span>
            </h2>
            <p className="text-xs md:text-sm font-bold text-[#1a1a1a]/70 dark:text-gray-300 max-w-md leading-relaxed mb-10 font-mono">
              Book a local arena slot. No pressure, no hassle. Just a quick setup to get your team on the field and the tournament running.
            </p>
            
            <button onClick={() => navigate('/dashboard?tab=host')} className="bg-gradient-to-b from-[#333] to-[#111] dark:from-cyan-400 dark:to-cyan-500 border border-[#000] dark:border-cyan-300 text-white dark:text-black px-8 py-4 rounded-full font-bold font-mono text-xs md:text-sm shadow-[0_8px_16px_rgba(0,0,0,0.4)] dark:shadow-[0_0_15px_rgba(0,240,255,0.3)] hover:shadow-[0_4px_10px_rgba(0,0,0,0.5)] hover:translate-y-1 transition-all duration-200 interactive-target cursor-pointer">
              Book an arena slot
            </button>
          </div>

          {/* Quirky Graphic Placeholder */}
          <div className="w-full md:w-[40%] mt-12 md:mt-0 flex justify-center md:justify-end relative z-10">
            {/* ASCII / Emoji Art character resembling the computer with sunglasses */}
            <div className="relative group cursor-pointer">
              <div className="text-[140px] md:text-[200px] leading-none drop-shadow-2xl transition-transform duration-300 group-hover:scale-105 animate-float-monitor">
                🖥️
              </div>
              <div className="absolute top-1/4 left-[15%] text-7xl md:text-8xl rotate-12 drop-shadow-xl transition-transform duration-300 group-hover:rotate-[20deg] group-hover:scale-110 animate-wiggle-sunglasses">
                😎
              </div>
              <div className="absolute -top-4 -right-4 text-6xl md:text-8xl -rotate-12 drop-shadow-xl transition-transform duration-300 group-hover:-rotate-[20deg] group-hover:-translate-y-2 animate-float-cocktail">
                🍸
              </div>
              {/* Arm / Hands simulation */}
              <div className="absolute -bottom-4 -left-8 text-6xl rotate-45 drop-shadow-lg animate-wave-hand">
                👋
              </div>
            </div>
          </div>
        </div>

        {/* Right Links Section */}
        <div className="w-full xl:w-[25%] flex flex-col justify-between py-4">
          <div className="flex flex-row justify-between font-mono text-sm font-bold text-[#1a1a1a] dark:text-gray-300 transition-colors">
            <div className="space-y-4">
              <button onClick={() => navigate('/dashboard')} className="block text-left hover:underline decoration-2 decoration-yellow-400 interactive-target cursor-pointer">Leagues</button>
              <button onClick={() => navigate('/radar')} className="block text-left hover:underline decoration-2 decoration-yellow-400 interactive-target cursor-pointer">Arenas</button>
            </div>
            <div className="space-y-4 text-right xl:text-left">
              <button onClick={() => setActiveModal('discord')} className="block text-right xl:text-left hover:underline decoration-2 decoration-yellow-400 interactive-target cursor-pointer">Discord</button>
              <button onClick={() => setActiveModal('instagram')} className="block text-right xl:text-left hover:underline decoration-2 decoration-yellow-400 interactive-target cursor-pointer">Instagram</button>
              <button onClick={() => setActiveModal('twitter')} className="block text-right xl:text-left hover:underline decoration-2 decoration-yellow-400 interactive-target cursor-pointer">X (Twitter)</button>
              <a href="/#contact" onClick={e => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }} className="block hover:underline decoration-2 decoration-yellow-400 interactive-target cursor-pointer">Help Desk</a>
              <button onClick={() => setActiveModal('terms')} className="block text-right xl:text-left hover:underline decoration-2 decoration-yellow-400 interactive-target cursor-pointer">Terms</button>
            </div>
          </div>

          <div className="mt-16 xl:mt-auto text-[10px] font-mono font-bold text-[#1a1a1a]/50 dark:text-gray-500 text-center xl:text-left border-t border-[#1a1a1a]/10 dark:border-white/10 pt-4 xl:border-0 xl:pt-0 transition-colors">
            <button onClick={() => setActiveModal('terms')} className="hover:underline cursor-pointer">@2026 Nova Hub Studio | Terms &amp; Conditions</button>
          </div>
        </div>

      </div>

      {/* Interactive Modals Portal */}
      {activeModal && (
        <div className="fixed inset-0 z-[99999] bg-black/80 backdrop-blur-md flex items-center justify-center p-4" onClick={() => setActiveModal(null)}>
          <div className="bg-white dark:bg-[#0c0f17] border-[3px] border-[#1a1a1a] dark:border-white/20 p-6 md:p-8 rounded-3xl max-w-lg w-full shadow-[8px_8px_0px_rgba(26,26,26,1)] dark:shadow-[8px_8px_0px_rgba(255,255,255,0.15)] text-[#1a1a1a] dark:text-white font-mono relative overflow-hidden" onClick={e => e.stopPropagation()}>
            <button 
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 bg-yellow-200 hover:bg-yellow-300 border-2 border-black px-2 py-0.5 text-xs font-black uppercase shadow-[2px_2px_0px_rgba(0,0,0,1)] cursor-pointer"
            >
              ✕ CLOSE
            </button>

            {activeModal === 'terms' && (
              <div className="space-y-4">
                <div className="border-b-[3px] border-[#1a1a1a] dark:border-white/20 pb-3">
                  <span className="text-[10px] font-black uppercase tracking-widest bg-yellow-200 text-black px-2 py-0.5 border border-black inline-block">LEGAL SPECIFICATION</span>
                  <h3 className="text-2xl font-black uppercase mt-2">Terms &amp; Community Rules</h3>
                </div>
                <div className="max-h-72 overflow-y-auto space-y-3 text-xs leading-relaxed pr-2 font-mono opacity-90">
                  <p><strong>1. Tournament Entry &amp; Stakes:</strong> All entry fees deposited for online or offline tournament slots are held securely in platform escrow until official bracket completion.</p>
                  <p><strong>2. Fair Play Policy:</strong> Unsportsmanlike conduct, game software modification, account sharing, or unauthorized substitute players will result in instant DQ and roster blacklisting.</p>
                  <p><strong>3. Venue Check-Ins:</strong> Players attending offline arena events must present their generated LAN Pass Token at stadium entrance desks 15 minutes prior to match schedule.</p>
                  <p><strong>4. Refunds &amp; Cancellations:</strong> Full refunds are automatically credited to player wallet balances if a tournament is cancelled by host organizers prior to match start.</p>
                </div>
                <button onClick={() => setActiveModal(null)} className="w-full mt-4 bg-yellow-200 hover:bg-yellow-300 text-black font-black uppercase text-xs py-3 border-[3px] border-black shadow-[4px_4px_0px_rgba(0,0,0,1)] cursor-pointer">
                  I Accept Terms &amp; Conditions
                </button>
              </div>
            )}

            {activeModal === 'discord' && (
              <div className="space-y-5 text-center">
                <div className="text-5xl">💬</div>
                <h3 className="text-2xl font-black uppercase text-purple-600 dark:text-purple-400">Join Nova Hub Discord</h3>
                <p className="text-xs opacity-80 leading-relaxed font-mono">Connect with 15,000+ local gamers, host custom scrims, find teammates, and get live match referee assistance 24/7!</p>
                <div className="bg-slate-100 dark:bg-white/5 border-2 border-black/20 p-3 rounded-xl flex items-center justify-between text-xs font-mono font-bold">
                  <span className="truncate">discord.gg/novahub</span>
                  <button onClick={() => copyToClipboard('https://discord.gg/novahub')} className="bg-yellow-200 hover:bg-yellow-300 text-black border border-black px-3 py-1 text-[10px] uppercase font-black cursor-pointer ml-2">
                    {copiedLink ? 'Copied ✓' : 'Copy'}
                  </button>
                </div>
                <a href="https://discord.com" target="_blank" rel="noopener noreferrer" className="block w-full bg-purple-600 hover:bg-purple-700 text-white font-black uppercase text-xs py-3 border-[3px] border-black shadow-[4px_4px_0px_rgba(0,0,0,1)] cursor-pointer text-center">
                  Launch Discord App →
                </a>
              </div>
            )}

            {activeModal === 'instagram' && (
              <div className="space-y-5 text-center">
                <div className="text-5xl">📸</div>
                <h3 className="text-2xl font-black uppercase text-pink-600 dark:text-pink-400">Instagram Community</h3>
                <p className="text-xs opacity-80 leading-relaxed font-mono">Watch highlight reels, match day photos, LAN trophy ceremonies, and winner announcements daily!</p>
                <div className="bg-slate-100 dark:bg-white/5 border-2 border-black/20 p-3 rounded-xl flex items-center justify-between text-xs font-mono font-bold">
                  <span className="truncate">instagram.com/novahub_esports</span>
                  <button onClick={() => copyToClipboard('https://instagram.com/novahub_esports')} className="bg-yellow-200 hover:bg-yellow-300 text-black border border-black px-3 py-1 text-[10px] uppercase font-black cursor-pointer ml-2">
                    {copiedLink ? 'Copied ✓' : 'Copy'}
                  </button>
                </div>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="block w-full bg-pink-600 hover:bg-pink-700 text-white font-black uppercase text-xs py-3 border-[3px] border-black shadow-[4px_4px_0px_rgba(0,0,0,1)] cursor-pointer text-center">
                  Visit Instagram Page →
                </a>
              </div>
            )}

            {activeModal === 'twitter' && (
              <div className="space-y-5 text-center">
                <div className="text-5xl">🐦</div>
                <h3 className="text-2xl font-black uppercase text-cyan-600 dark:text-cyan-400">X (Twitter) Feed</h3>
                <p className="text-xs opacity-80 leading-relaxed font-mono">Follow live bracket score updates, regional tournament drops, esports transfer news, and system updates.</p>
                <div className="bg-slate-100 dark:bg-white/5 border-2 border-black/20 p-3 rounded-xl flex items-center justify-between text-xs font-mono font-bold">
                  <span className="truncate">x.com/novahub_arena</span>
                  <button onClick={() => copyToClipboard('https://x.com/novahub_arena')} className="bg-yellow-200 hover:bg-yellow-300 text-black border border-black px-3 py-1 text-[10px] uppercase font-black cursor-pointer ml-2">
                    {copiedLink ? 'Copied ✓' : 'Copy'}
                  </button>
                </div>
                <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="block w-full bg-cyan-500 hover:bg-cyan-600 text-black font-black uppercase text-xs py-3 border-[3px] border-black shadow-[4px_4px_0px_rgba(0,0,0,1)] cursor-pointer text-center">
                  Follow on X →
                </a>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ════════════════════════════════════════════
          Giant Himalayan Wordmark Section
          Blue snowy Himalayas backdrop + visible
          "NOVA HUB" text + animated snow particles
      ════════════════════════════════════════════ */}
      <div className="w-full relative overflow-hidden border-t-[3px] border-[#1a1a1a]/20 dark:border-white/10" style={{ height: '340px' }}>

        {/* Blue Himalayan landscape background */}
        <img
          src="/blue_himalayas_footer.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center select-none pointer-events-none"
          style={{ zIndex: 1, filter: 'brightness(0.75) saturate(1.1)' }}
        />

        {/* Teal-blue overlay to blend with website color palette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            zIndex: 2,
            background: 'linear-gradient(to bottom, rgba(196,228,227,0.35) 0%, rgba(100,180,200,0.15) 40%, rgba(20,60,90,0.35) 100%)',
          }}
        />

        {/* Animated Snow Canvas */}
        <HimalayaSnow />

        {/* ──── NOVA HUB VISIBLE TEXT ──── */}
        <div
          className="absolute bottom-0 left-0 w-full flex items-end justify-center overflow-hidden"
          style={{ zIndex: 4, paddingBottom: '0px' }}
        >
          <h1
            className="text-[16vw] font-black leading-none select-none uppercase text-center transition-all duration-700 hover:scale-[1.015] cursor-default"
            style={{
              fontFamily: '"Inter", "Outfit", sans-serif',
              letterSpacing: '-0.03em',
              lineHeight: '0.88',
              /* Clearly visible white text with cyan tint and strong shadow for depth */
              color: 'rgba(255, 255, 255, 0.90)',
              textShadow: [
                '0 0 60px rgba(100, 220, 255, 0.55)',
                '0 0 20px rgba(180, 240, 255, 0.4)',
                '0 4px 24px rgba(0, 60, 100, 0.65)',
                '0 2px 6px rgba(0, 0, 0, 0.5)',
              ].join(', '),
              WebkitTextStroke: '1px rgba(150, 230, 255, 0.3)',
            }}
          >
            NOVA HUB
          </h1>
        </div>

        {/* Bottom fade out */}
        <div
          className="absolute bottom-0 left-0 w-full pointer-events-none dark:hidden"
          style={{
            zIndex: 5,
            height: '48px',
            background: 'linear-gradient(to bottom, transparent, rgba(196,228,227,0.9))',
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-full pointer-events-none dark:block hidden"
          style={{
            zIndex: 5,
            height: '48px',
            background: 'linear-gradient(to bottom, transparent, rgba(7,9,13,0.95))',
          }}
        />
      </div>
    </footer>
  );
};

export default Footer;
