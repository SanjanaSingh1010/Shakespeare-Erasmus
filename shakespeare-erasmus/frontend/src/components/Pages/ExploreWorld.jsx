import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { COUNTRY_NODES, PLACEHOLDER_MESSAGES, REGIONS } from '../../data/globeData';

const R = 2.0;
const MR = 0.032;
// Use a high-quality dark earth texture for accurate continent boundaries
const EARTH_TEXTURE = 'https://unpkg.com/three-globe/example/img/earth-dark.jpg';

function ll2v3(lat, lng, r = R) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta)
  );
}

// ── GLOBE ────────────────────────────────────────────────────────────────────
function Globe({ nodes, selectedId, onSelect }) {
  const mountRef = useRef(null), sceneRef = useRef(null), camRef = useRef(null),
    rendRef = useRef(null), globeRef = useRef(null), markRef = useRef([]),
    frameRef = useRef(null), drag = useRef(false), prev = useRef({ x: 0, y: 0 }),
    vel = useRef({ x: 0, y: 0 }), idle = useRef(true), idleTm = useRef(null),
    ray = useRef(new THREE.Raycaster()), m2 = useRef(new THREE.Vector2()),
    dragged = useRef(false), labelsRef = useRef(null);

  useEffect(() => {
    const el = mountRef.current; if (!el) return;
    const W = el.clientWidth, H = el.clientHeight;
    const scene = new THREE.Scene(); sceneRef.current = scene;
    const cam = new THREE.PerspectiveCamera(38, W / H, 0.1, 200);
    cam.position.z = 5.6; camRef.current = cam;
    const rend = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    rend.setSize(W, H); rend.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    rend.setClearColor(0x000000, 0); el.appendChild(rend.domElement); rendRef.current = rend;

    // Lights
    scene.add(new THREE.AmbientLight(0xffffff, 0.6));
    const sl = new THREE.DirectionalLight(0xffb0ca, 1.8); sl.position.set(5, 3, 5); scene.add(sl);
    const bl = new THREE.DirectionalLight(0x5bd5fc, 1.0); bl.position.set(-5, -2, -5); scene.add(bl);
    
    // Stars / Particles
    const sv = []; for (let i = 0; i < 2000; i++) sv.push((Math.random() - .5) * 180, (Math.random() - .5) * 180, (Math.random() - .5) * 180);
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(sv, 3));
    scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: 0.05, transparent: true, opacity: 0.4 })));

    // Globe Texture
    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin('anonymous');
    const tex = loader.load(EARTH_TEXTURE);
    
    const globeMat = new THREE.MeshPhongMaterial({
      map: tex,
      color: new THREE.Color('#101530'), // Deep midnight blue tint
      emissive: new THREE.Color('#050510'),
      specular: new THREE.Color('#ff4d9d'), // Pink highlights
      shininess: 25
    });
    const globe = new THREE.Mesh(new THREE.SphereGeometry(R, 64, 64), globeMat);
    scene.add(globe); globeRef.current = globe;

    // Atmosphere halo
    const atm = new THREE.Mesh(new THREE.SphereGeometry(R * 1.05, 48, 48),
      new THREE.MeshLambertMaterial({ color: new THREE.Color('#ff4d9d'), transparent: true, opacity: 0.15, side: THREE.BackSide, blending: THREE.AdditiveBlending, depthWrite: false }));
    scene.add(atm);

    // Orbital rings
    const rMat = (op = 0.25) => new THREE.MeshBasicMaterial({ color: '#ff4d9d', transparent: true, opacity: op, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending });
    const mkRing = (rx, ry, rz, sc = 1, op = 0.25) => {
      const m = new THREE.Mesh(new THREE.TorusGeometry(R * sc, 0.002, 2, 128), rMat(op));
      m.rotation.set(rx, ry, rz); scene.add(m); return m;
    };
    mkRing(0, 0, 0, 1.15, 0.2);
    mkRing(Math.PI / 4, 0, 0, 1.30, 0.15);
    mkRing(-Math.PI / 6, 0, Math.PI / 3, 1.45, 0.1);

    // Markers and Nodes
    const mg = new THREE.Group(); globe.add(mg); const marks = [];
    nodes.forEach(nd => {
      const pos = ll2v3(nd.position.lat, nd.position.lng);
      const ring = new THREE.Mesh(new THREE.SphereGeometry(MR * 2.8, 12, 12),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(nd.color.primary), transparent: true, opacity: 0.25, depthWrite: false, blending: THREE.AdditiveBlending }));
      ring.position.copy(pos);
      const dot = new THREE.Mesh(new THREE.SphereGeometry(MR, 12, 12),
        new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffffff') })); // Bright core
      dot.position.copy(pos);
      mg.add(ring, dot); marks.push({ dot, ring, nd });
    });
    markRef.current = marks;

    // Connection Arcs
    const lineGroup = new THREE.Group();
    globe.add(lineGroup);
    const matLine = new THREE.LineBasicMaterial({ color: new THREE.Color('#ff4d9d'), transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending });
    
    nodes.forEach(n1 => {
      if (n1.connections) {
        n1.connections.forEach(targetId => {
          const n2 = nodes.find(x => x.id === targetId);
          if (n2) {
            const p1 = ll2v3(n1.position.lat, n1.position.lng);
            const p2 = ll2v3(n2.position.lat, n2.position.lng);
            const dist = p1.distanceTo(p2);
            const mid = p1.clone().lerp(p2, 0.5).normalize().multiplyScalar(R + dist * 0.25);
            const curve = new THREE.QuadraticBezierCurve3(p1, mid, p2);
            const pts = curve.getPoints(24);
            const geo = new THREE.BufferGeometry().setFromPoints(pts);
            lineGroup.add(new THREE.Line(geo, matLine));
          }
        });
      }
    });

    // Animate
    let t = 0;
    const loop = () => {
      frameRef.current = requestAnimationFrame(loop); t += 0.01;
      if (idle.current) { globe.rotation.y += 0.0015; }
      else { globe.rotation.x += vel.current.x; globe.rotation.y += vel.current.y; vel.current.x *= 0.88; vel.current.y *= 0.88; }
      marks.forEach(({ ring, nd }) => {
        const sel = nd.id === selectedId;
        ring.material.opacity = sel ? 0.7 + 0.3 * Math.sin(t * 4) : 0.15 + 0.1 * Math.sin(t * 2 + nd.position.lng * 0.04);
        ring.scale.setScalar(sel ? 2.2 + 0.3 * Math.sin(t * 4) : 1);
      });

      // Map 3D positions to CSS labels
      if (labelsRef.current) {
        const w = el.clientWidth, h = el.clientHeight;
        marks.forEach(({ dot, nd }, i) => {
          const child = labelsRef.current.children[i];
          if (child) {
            const pos = dot.position.clone();
            pos.applyMatrix4(globe.matrixWorld);
            const dist = cam.position.distanceTo(pos);
            
            // Only show labels on the front half of the globe
            if (dist > cam.position.z + 0.3) {
              child.style.opacity = 0;
              child.style.pointerEvents = 'none';
            } else {
              pos.project(cam);
              const x = (pos.x * 0.5 + 0.5) * w;
              const y = (pos.y * -0.5 + 0.5) * h;
              child.style.transform = `translate(-50%, -100%) translate(${x}px, ${y - 12}px)`;
              child.style.opacity = nd.id === selectedId ? 1 : 0.6;
              child.style.pointerEvents = 'auto';
              child.style.zIndex = Math.round(100 - dist * 10);
              
              if (nd.id === selectedId) {
                child.style.color = '#fff';
                child.style.textShadow = '0 0 10px #ff4d9d, 0 0 20px #ff4d9d';
                child.style.transform += ' scale(1.1)';
              } else {
                child.style.color = '#ffb0ca';
                child.style.textShadow = '0 0 4px rgba(0,0,0,0.8)';
              }
            }
          }
        });
      }

      rend.render(scene, cam);
    };
    loop();

    const onResize = () => { if (!el) return; const w = el.clientWidth, h = el.clientHeight; cam.aspect = w / h; cam.updateProjectionMatrix(); rend.setSize(w, h); };
    window.addEventListener('resize', onResize);
    return () => { cancelAnimationFrame(frameRef.current); window.removeEventListener('resize', onResize); rend.dispose(); if (el.contains(rend.domElement)) el.removeChild(rend.domElement); };
  }, [nodes, selectedId]);

  const resetIdle = useCallback(() => { idle.current = false; clearTimeout(idleTm.current); idleTm.current = setTimeout(() => { idle.current = true; }, 5000); }, []);
  const onDown = useCallback(e => { drag.current = true; dragged.current = false; resetIdle(); const s = e.touches ? e.touches[0] : e; prev.current = { x: s.clientX, y: s.clientY }; }, [resetIdle]);
  const onMove = useCallback(e => { if (!drag.current) return; const s = e.touches ? e.touches[0] : e; const dx = s.clientX - prev.current.x, dy = s.clientY - prev.current.y; if (Math.abs(dx) + Math.abs(dy) > 2) dragged.current = true; prev.current = { x: s.clientX, y: s.clientY }; vel.current.y += dx * 0.004; vel.current.x += dy * 0.004; if (globeRef.current) { globeRef.current.rotation.y += dx * 0.004; globeRef.current.rotation.x += dy * 0.004; } }, []);
  const onUp = useCallback(() => { drag.current = false; }, []);
  const onWheel = useCallback(e => { if (!camRef.current) return; resetIdle(); camRef.current.position.z = Math.max(3.2, Math.min(10, camRef.current.position.z + e.deltaY * 0.005)); }, [resetIdle]);
  const onClick = useCallback(e => { if (dragged.current || !mountRef.current || !camRef.current) return; const rect = mountRef.current.getBoundingClientRect(); m2.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1; m2.current.y = -((e.clientY - rect.top) / rect.height) * 2 + 1; ray.current.setFromCamera(m2.current, camRef.current); const hits = ray.current.intersectObjects(markRef.current.map(m => m.dot), false); if (hits.length > 0) { const f = markRef.current.find(m => m.dot === hits[0].object); if (f) onSelect(f.nd.id); } }, [onSelect]);

  return (
    <div className="relative w-full h-full">
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" onMouseDown={onDown} onMouseMove={onMove} onMouseUp={onUp} onMouseLeave={onUp} onTouchStart={onDown} onTouchMove={onMove} onTouchEnd={onUp} onWheel={onWheel} onClick={onClick} style={{ touchAction: 'none' }} />
      <div ref={labelsRef} className="absolute inset-0 pointer-events-none overflow-hidden">
        {nodes.map(n => (
          <div key={n.id} onClick={(e) => { e.stopPropagation(); onSelect(n.id); resetIdle(); }} 
               className="absolute top-0 left-0 text-[10px] uppercase tracking-widest font-bold whitespace-nowrap transition-all duration-300 cursor-pointer pointer-events-auto hover:text-white"
               style={{ willChange: 'transform, opacity' }}>
            {n.name}
          </div>
        ))}
      </div>
    </div>
  );
}

// ── INFO PANEL ────────────────────────────────────────────────────────────────
function InfoPanel({ node }) {
  const existing = node.contributors || [];
  const needed = 20 - existing.length;
  
  const dummyFill = needed > 0 ? Array.from({ length: needed }).map((_, i) => ({
    id: `dummy-${node.id}-${i}`,
    name: `Storyteller ${existing.length + i + 1}`,
    avatar: `https://i.pravatar.cc/150?img=${((existing.length + i) % 70) + 1}`
  })) : [];

  const contributorsToDisplay = [...existing, ...dummyFill].slice(0, 20);

  return (
    <div className="h-full flex flex-col gap-0 overflow-hidden">
      <div className="mb-6">
        <span className="text-[11px] uppercase tracking-widest font-semibold" style={{ color: '#5bd5fc' }}>Selected Destination</span>
        <h2 className="font-serif text-4xl font-bold text-white mt-1 mb-2">{node.name}</h2>
        <p className="text-sm leading-relaxed" style={{ color: '#e0bec7' }}>{node.description}</p>
      </div>
      <div className="mb-6">
        <h3 className="text-xs uppercase tracking-widest font-bold mb-3" style={{ color: '#ffb0ca' }}>Reimagining Shakespeare</h3>
        <div className="rounded-2xl p-4" style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(40px)', border: '1px solid rgba(255,255,255,0.1)' }}>
          <blockquote className="font-serif italic text-lg mb-2 leading-snug" style={{ color: '#f0c12c' }}>
            "{node.shakespeareInterpretation.quote}"
          </blockquote>
          <cite className="text-white/60 text-sm not-italic">— {node.shakespeareInterpretation.work}</cite>
          {node.shakespeareInterpretation.adaptationNote && (
            <p className="text-white/50 text-xs leading-relaxed mt-2 pt-2 border-t border-white/10">{node.shakespeareInterpretation.adaptationNote}</p>
          )}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto pr-2" style={{ scrollbarWidth: 'none' }}>
        <h3 className="text-xs uppercase tracking-widest font-bold mb-3 text-white/40">Featured Participants</h3>
        <div className="grid grid-cols-4 gap-2 pb-4">
          {contributorsToDisplay.map(c => (
            <div key={c.id} className="rounded-lg p-2 cursor-pointer group transition-all hover:bg-white/10 flex flex-col items-center text-center" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
              <div className="w-10 h-10 rounded-full overflow-hidden mb-1.5 border border-white/20 group-hover:border-[#5bd5fc] transition-colors">
                <img src={c.avatar} alt={c.name} className="w-full h-full object-cover" />
              </div>
              <div className="text-white text-[10px] font-semibold leading-tight line-clamp-1 w-full">{c.name}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="h-full flex flex-col items-center justify-center text-center gap-5 px-8">
      <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{ background: 'rgba(255,77,157,0.08)', border: '1px solid rgba(255,77,157,0.2)' }}>
        <span className="material-symbols-outlined text-4xl" style={{ color: '#ff4d9d' }}>public</span>
      </div>
      <div>
        <h3 className="font-serif text-2xl text-white mb-2">Select a Country</h3>
        <p className="text-sm text-white/40 leading-relaxed italic">"All the world's a stage — rotate the globe and touch a glowing node to begin your journey."</p>
      </div>
      <p className="text-[11px] text-white/20 uppercase tracking-widest">Drag · Scroll to zoom · Click a pin</p>
    </div>
  );
}

// ── MAIN PAGE ─────────────────────────────────────────────────────────────────
export default function ExploreWorld() {
  const [selectedId, setSelectedId] = useState(null);
  const [search, setSearch] = useState('');
  const [region, setRegion] = useState('All Regions');

  const filtered = COUNTRY_NODES.filter(n => {
    const ms = n.name.toLowerCase().includes(search.toLowerCase()) || n.region.toLowerCase().includes(search.toLowerCase());
    const mr = region === 'All Regions' || n.region === region;
    return ms && mr;
  });
  const sel = COUNTRY_NODES.find(n => n.id === selectedId);

  return (
    <div className="w-full relative overflow-hidden flex flex-col" style={{ height: 'calc(100vh - 4rem)', background: '#0B0B0F' }}>
      {/* Atmospheric bg */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px]" style={{ background: 'radial-gradient(circle,rgba(123,44,191,0.13) 0%,transparent 70%)', filter: 'blur(80px)' }} />
        <div className="absolute -bottom-1/4 -left-1/4 w-[800px] h-[800px]" style={{ background: 'radial-gradient(circle,rgba(76,201,240,0.12) 0%,transparent 70%)', filter: 'blur(80px)' }} />
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(#ffffff 1px,transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      <main className="relative z-10 flex-1 flex gap-10 px-10 py-6 overflow-hidden">
        {/* LEFT */}
        <section className="flex-1 flex flex-col min-w-0 overflow-hidden">
          <header className="mb-4 flex-shrink-0">
            <h1 className="font-serif text-4xl xl:text-5xl font-bold text-white uppercase tracking-tight mb-1">Explore The World</h1>
            <div className="flex items-center gap-3 text-sm font-semibold tracking-widest uppercase" style={{ color: '#5bd5fc' }}>
              <span className="w-12 h-px bg-[#5bd5fc]" />Global Festival Perspective
            </div>
          </header>

          {/* Filters (Simplified, removed legend) */}
          <div className="flex items-center gap-3 mb-3 flex-shrink-0 flex-wrap">
            <div className="relative">
              <span className="material-symbols-outlined absolute left-2.5 top-1/2 -translate-y-1/2 text-white/30 text-sm">search</span>
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search countries..."
                className="bg-white/5 border border-white/10 rounded-full pl-8 pr-3 py-1.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-white/25 w-40" />
            </div>
            <select value={region} onChange={e => setRegion(e.target.value)}
              className="border border-white/10 rounded-full px-3 py-1.5 text-xs text-white/70 focus:outline-none cursor-pointer"
              style={{ background: 'rgba(11,11,15,0.9)' }}>
              {REGIONS.map(r => <option key={r} value={r} style={{ background: '#0d0d1a' }}>{r}</option>)}
            </select>
          </div>

          {/* Globe — circular with pink glow */}
          <div className="flex-1 relative flex items-center justify-center min-h-0 overflow-hidden">
            <div className="relative rounded-full overflow-hidden"
              style={{
                width: 'min(620px, 95%)', aspectRatio: '1',
                boxShadow: '0 0 60px rgba(255,77,157,0.30),0 0 120px rgba(255,77,157,0.10)',
                border: '1px solid rgba(255,77,157,0.15)'
              }}>
              <Globe nodes={filtered} selectedId={selectedId} onSelect={id => setSelectedId(p => p === id ? null : id)} />
            </div>
            {sel && (
              <div className="absolute top-4 left-4 rounded-xl px-4 py-2 pointer-events-none animate-slide-up" style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(40px)', border: '1px solid rgba(255,255,255,0.15)' }}>
                <div className="text-[10px] font-bold uppercase tracking-widest" style={{ color: '#5bd5fc' }}>Live Connection</div>
                <div className="text-white font-serif text-lg">{sel.name}</div>
              </div>
            )}
          </div>
        </section>

        {/* RIGHT */}
        <section className="w-[420px] xl:w-[480px] flex-shrink-0 h-full">
          <div className="h-full rounded-3xl p-8 flex flex-col relative overflow-hidden"
            style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(40px)', border: '1px solid rgba(255,255,255,0.1)', borderTop: '1px solid rgba(255,255,255,0.2)', boxShadow: '0 8px 60px rgba(0,0,0,0.5)' }}>
            <div className="absolute top-0 left-0 w-full h-px" style={{ background: 'linear-gradient(90deg,transparent,rgba(255,77,157,0.4),transparent)' }} />
            {sel ? <InfoPanel key={sel.id} node={sel} /> : <EmptyState />}
          </div>
        </section>
      </main>

      {/* Bottom Icon Bar */}
      <div className="w-full flex-shrink-0 bg-[#05050a]/60 backdrop-blur-xl border-t border-white/10 p-3 z-50 overflow-hidden">
        <div className="flex items-center gap-3 overflow-x-auto px-6 pb-2 pt-1" style={{ scrollbarWidth: 'none' }}>
          {filtered.map(node => (
            <button 
              key={node.id}
              onClick={() => setSelectedId(node.id === selectedId ? null : node.id)}
              className={`flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-full transition-all border ${selectedId === node.id ? 'bg-white/10 border-[#5bd5fc] shadow-[0_0_15px_rgba(91,213,252,0.2)]' : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/30'}`}
            >
              <div 
                className="w-2.5 h-2.5 rounded-full" 
                style={{ backgroundColor: node.color.primary, boxShadow: `0 0 10px ${node.color.primary}` }}
              />
              <span className={`text-[10px] font-bold uppercase tracking-widest ${selectedId === node.id ? 'text-white' : 'text-white/60'}`}>
                {node.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
