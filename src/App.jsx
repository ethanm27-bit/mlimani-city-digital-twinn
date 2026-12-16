import React from 'react';
import { useMemo, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Html, OrbitControls, Sky } from '@react-three/drei';
import { Search, Compass, MapPin, Building2, Utensils, Ticket, Info, X, ChevronRight, RotateCcw, Layers3, LocateFixed } from 'lucide-react';

const destinations = [
  { id: 'mall', name: 'Shopping Mall', type: 'Retail', detail: 'The principal retail building at the heart of the complex.', zone: 'Mall', position: [0, 0, 0], icon: 'retail' },
  { id: 'conference', name: 'Conference Centre', type: 'Events & meetings', detail: 'A dedicated venue for conferences, meetings and events.', zone: 'Conference', position: [-25, 0, -30], icon: 'events' },
  { id: 'office-1', name: 'Office Building 01', type: 'Offices', detail: 'One of six double-storey office buildings in the office park.', zone: 'Office Park', position: [29, 0, -34], icon: 'office' },
  { id: 'office-2', name: 'Office Building 02', type: 'Offices', detail: 'One of six double-storey office buildings in the office park.', zone: 'Office Park', position: [47, 0, -34], icon: 'office' },
  { id: 'office-3', name: 'Office Building 03', type: 'Offices', detail: 'One of six double-storey office buildings in the office park.', zone: 'Office Park', position: [29, 0, -17], icon: 'office' },
  { id: 'office-4', name: 'Office Building 04', type: 'Offices', detail: 'One of six double-storey office buildings in the office park.', zone: 'Office Park', position: [47, 0, -17], icon: 'office' },
  { id: 'office-5', name: 'Office Building 05', type: 'Offices', detail: 'One of six double-storey office buildings in the office park.', zone: 'Office Park', position: [29, 0, 0], icon: 'office' },
  { id: 'office-6', name: 'Office Building 06', type: 'Offices', detail: 'One of six double-storey office buildings in the office park.', zone: 'Office Park', position: [47, 0, 0], icon: 'office' },
];

function FacadeGlass({ position, width, height, depth = 0.12, panes = 8, tint = '#39545a' }) {
  return (
    <group position={position}>
      <mesh>
        <boxGeometry args={[width, height, depth]} />
        <meshStandardMaterial color={tint} metalness={0.48} roughness={0.24} />
      </mesh>
      {Array.from({ length: panes + 1 }).map((_, i) => (
        <mesh key={i} position={[-width / 2 + (width / panes) * i, 0, depth / 2 + 0.012]}>
          <boxGeometry args={[0.075, height, 0.035]} />
          <meshStandardMaterial color="#c5b99e" metalness={0.35} roughness={0.4} />
        </mesh>
      ))}
    </group>
  );
}

function MallComplex({ selected, onSelect }) {
  const cream = '#d4cbb7';
  const pale = '#e2dac8';
  const dark = '#26383a';
  return (
    <group position={[0, 0, 0]}>
      {/* Main retail volume: massing is indicative; facade language is based on published exterior photographs. */}
      <mesh position={[0, 5.1, 0]} castShadow receiveShadow onClick={onSelect}>
        <boxGeometry args={[47, 10.2, 31]} />
        <meshStandardMaterial color={selected ? '#d8bd89' : cream} roughness={0.78} />
      </mesh>
      {/* Lower retail wings and stepped entrance frontage */}
      <mesh position={[-18, 3.4, 16]} castShadow onClick={onSelect}>
        <boxGeometry args={[17, 6.8, 8]} />
        <meshStandardMaterial color={pale} roughness={0.8} />
      </mesh>
      <mesh position={[17, 3.6, 15.5]} castShadow onClick={onSelect}>
        <boxGeometry args={[13, 7.2, 9]} />
        <meshStandardMaterial color={cream} roughness={0.8} />
      </mesh>
      <mesh position={[0, 10.35, 0]} castShadow>
        <boxGeometry args={[48.2, 0.55, 32.2]} />
        <meshStandardMaterial color="#b6a98f" roughness={0.85} />
      </mesh>
      {/* Long glazed retail frontage */}
      <FacadeGlass position={[0, 3.15, 15.62]} width={37} height={4.25} panes={14} tint="#314c52" />
      <FacadeGlass position={[-18, 2.5, 20.08]} width={12.5} height={3.5} panes={5} tint="#344f54" />
      <FacadeGlass position={[17, 2.6, 20.12]} width={9.5} height={3.7} panes={4} tint="#344f54" />
      {/* Strong horizontal facade bands */}
      <mesh position={[0, 5.65, 15.72]}>
        <boxGeometry args={[46, 0.42, 0.5]} />
        <meshStandardMaterial color="#b6a88c" />
      </mesh>
      <mesh position={[0, 8.9, 15.58]}>
        <boxGeometry args={[46, 0.32, 0.42]} />
        <meshStandardMaterial color="#b7aa91" />
      </mesh>
      {/* Entrance portal and projecting canopy */}
      <mesh position={[0, 4.1, 20.25]} castShadow>
        <boxGeometry args={[13.5, 7.8, 0.65]} />
        <meshStandardMaterial color="#c3b394" />
      </mesh>
      <FacadeGlass position={[0, 3.4, 20.62]} width={10.8} height={5.2} panes={5} tint="#203c44" />
      <mesh position={[0, 7.15, 22.2]} castShadow>
        <boxGeometry args={[17, 0.48, 5.4]} />
        <meshStandardMaterial color="#d9cfb9" roughness={0.65} />
      </mesh>
      {[-7, 7].map(x => <mesh key={x} position={[x, 3.2, 21.6]} castShadow><boxGeometry args={[0.42, 6.4, 0.42]} /><meshStandardMaterial color="#c5b795" /></mesh>)}
      {/* Repeated shopfront piers and signage panels */}
      {Array.from({ length: 9 }).map((_, i) => (
        <group key={i} position={[-18 + i * 4.5, 3.1, 15.95]}>
          <mesh><boxGeometry args={[0.18, 4.9, 0.22]} /><meshStandardMaterial color="#c8b99a" /></mesh>
          <mesh position={[0, 2.85, 0.14]}><boxGeometry args={[3.6, 0.42, 0.12]} /><meshStandardMaterial color={i % 2 ? '#52666a' : '#6c5b47'} /></mesh>
        </group>
      ))}
      {/* Roof plant, screened service zone and skylight strips */}
      <mesh position={[12, 10.95, -5]} castShadow>
        <boxGeometry args={[11, 1.25, 12]} />
        <meshStandardMaterial color="#b7ad99" roughness={0.9} />
      </mesh>
      {[-9, -4, 1, 6].map(x => <mesh key={x} position={[x, 10.68, -1]}><boxGeometry args={[1.5, 0.12, 22]} /><meshStandardMaterial color="#80908a" metalness={0.35} roughness={0.35} /></mesh>)}
      <Html position={[0, 13, 0]} center distanceFactor={85} style={{ pointerEvents: 'none' }}>
        <div className={\`scene-label \${selected ? 'active' : ''}\`}>MLIMANI CITY MALL</div>
      </Html>
    </group>
  );
}

function OfficeBlock({ position, index, selected, onSelect }) {
  const width = 13.5;
  const depth = 11.5;
  const height = 7.6;
  const stone = index % 2 ? '#c9c2b1' : '#bcb8a8';
  return (
    <group position={position}>
      <mesh position={[0, height / 2, 0]} castShadow receiveShadow onClick={onSelect}>
        <boxGeometry args={[width, height, depth]} />
        <meshStandardMaterial color={selected ? '#d8bd89' : stone} roughness={0.82} />
      </mesh>
      {/* Two clearly articulated office floors */}
      {[2.15, 5.35].map((y, floor) => (
        <group key={floor}>
          <FacadeGlass position={[0, y, depth / 2 + 0.08]} width={width - 2.1} height={1.55} panes={6} tint="#526b70" />
          <mesh position={[0, y - 1.05, depth / 2 + 0.1]}>
            <boxGeometry args={[width + 0.3, 0.22, 0.48]} />
            <meshStandardMaterial color="#d9d0bc" />
          </mesh>
        </group>
      ))}
      {/* Stone-clad end piers and roof parapet */}
      {[-1, 1].map(side => <mesh key={side} position={[side * (width / 2 - 0.48), 3.8, depth / 2 + 0.16]}><boxGeometry args={[0.82, 7.2, 0.42]} /><meshStandardMaterial color="#a99d84" /></mesh>)}
      <mesh position={[0, height + 0.18, 0]}><boxGeometry args={[width + 0.7, 0.36, depth + 0.7]} /><meshStandardMaterial color="#a99f89" /></mesh>
      <mesh position={[0, 0.45, depth / 2 + 0.2]}><boxGeometry args={[2.2, 0.9, 0.25]} /><meshStandardMaterial color="#344b4e" /></mesh>
      <Html position={[0, height + 1.8, 0]} center distanceFactor={78} style={{ pointerEvents: 'none' }}>
        <div className={\`scene-label \${selected ? 'active' : ''}\`}>OFFICE {String(index + 1).padStart(2, '0')}</div>
      </Html>
    </group>
  );
}

function ConferenceCentre({ selected, onSelect }) {
  return (
    <group position={[-39, 0, -31]}>
      <mesh position={[0, 4.1, 0]} castShadow receiveShadow onClick={onSelect}>
        <boxGeometry args={[31, 8.2, 22]} />
        <meshStandardMaterial color={selected ? '#d8bd89' : '#c9c0ac'} roughness={0.82} />
      </mesh>
      <mesh position={[0, 8.35, 0]} castShadow>
        <boxGeometry args={[32, 0.55, 23]} />
        <meshStandardMaterial color="#a99d84" />
      </mesh>
      {/* Broad event foyer glazing */}
      <FacadeGlass position={[0, 3.15, 11.12]} width={23} height={4.7} panes={10} tint="#314d52" />
      <mesh position={[0, 5.85, 11.28]}><boxGeometry args={[27, 0.38, 0.42]} /><meshStandardMaterial color="#a99b80" /></mesh>
      {/* Entrance canopy and supporting columns */}
      <mesh position={[0, 6.1, 14.2]} castShadow><boxGeometry args={[17, 0.5, 5.8]} /><meshStandardMaterial color="#d8cfbc" /></mesh>
      {[-7, -3.5, 3.5, 7].map(x => <mesh key={x} position={[x, 2.9, 13.4]} castShadow><boxGeometry args={[0.38, 5.6, 0.38]} /><meshStandardMaterial color="#b6a98e" /></mesh>)}
      {/* Recessed high-level clerestory band */}
      <FacadeGlass position={[0, 7.15, 11.1]} width={20} height={1.15} panes={8} tint="#536b6c" />
      <Html position={[0, 10.4, 0]} center distanceFactor={80} style={{ pointerEvents: 'none' }}>
        <div className={\`scene-label \${selected ? 'active' : ''}\`}>CONFERENCE CENTRE</div>
      </Html>
    </group>
  );
}

function Tree({ position, palm = false }) {
  return (
    <group position={position}>
      <mesh position={[0, 1.25, 0]} castShadow><cylinderGeometry args={[0.18, 0.28, 2.5, 7]} /><meshStandardMaterial color="#68523a" /></mesh>
      {palm ? (
        <group position={[0, 2.5, 0]}>
          {Array.from({ length: 7 }).map((_, i) => <mesh key={i} rotation={[0.2, i * Math.PI * 2 / 7, -0.62]} position={[Math.sin(i * Math.PI * 2 / 7) * 1.1, 0.25, Math.cos(i * Math.PI * 2 / 7) * 1.1]}><coneGeometry args={[0.34, 2.5, 5]} /><meshStandardMaterial color="#55704e" /></mesh>)}
        </group>
      ) : <mesh position={[0, 3.2, 0]} castShadow><sphereGeometry args={[1.65, 8, 7]} /><meshStandardMaterial color="#58704f" roughness={1} /></mesh>}
    </group>
  );
}

function ParkingArea({ position, width = 42, depth = 24, rows = 2 }) {
  return (
    <group position={position}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.015, 0]}>
        <planeGeometry args={[width, depth]} />
        <meshStandardMaterial color="#626a68" roughness={1} />
      </mesh>
      {Array.from({ length: Math.floor(width / 3.1) }).map((_, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[-width / 2 + 1.55 + i * 3.1, 0.012, 0]}>
          <planeGeometry args={[0.1, depth - 1.2]} />
          <meshBasicMaterial color="#d6d2c4" />
        </mesh>
      ))}
      {Array.from({ length: rows }).map((_, i) => (
        <mesh key={\`row-\${i}\`} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.016, -depth / 2 + 4 + i * 8]}>
          <planeGeometry args={[width - 1, 0.12]} />
          <meshBasicMaterial color="#d6d2c4" />
        </mesh>
      ))}
    </group>
  );
}

function Site({ selected, setSelected }) {
  const trees = useMemo(() => {
    const points = [
      [-57, -37], [-54, -25], [-55, 3], [-52, 28], [-44, 39], [-28, 42], [-10, 42], [12, 42], [30, 39], [53, 31],
      [62, 15], [62, -7], [60, -31], [45, -42], [25, -44], [2, -44], [-23, -43], [-45, -40],
      [-24, 23], [-30, 24], [25, 27], [31, 28], [50, -3], [52, 5], [-51, 13], [-48, 17],
      [-12, 29], [7, 30], [18, -36], [8, -37], [-44, -8], [-48, -2]
    ];
    return points;
  }, []);
  const officePositions = [
    [29, 0, -34], [47, 0, -34],
    [29, 0, -17], [47, 0, -17],
    [29, 0, 0], [47, 0, 0]
  ];
  return (
    <group>
      {/* Landscape/site ground. Circulation is indicative, not surveyed. */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.32, 0]} receiveShadow>
        <planeGeometry args={[160, 132]} />
        <meshStandardMaterial color="#52634f" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.23, 0]}>
        <planeGeometry args={[140, 112]} />
        <meshStandardMaterial color="#b6b09e" roughness={1} />
      </mesh>
      {/* Main access road and internal drives */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.16, 47]}>
        <planeGeometry args={[160, 10]} /><meshStandardMaterial color="#444e4e" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-5, -0.15, 8]}>
        <planeGeometry args={[120, 7]} /><meshStandardMaterial color="#59615e" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[8, -0.145, -8]}>
        <planeGeometry args={[8, 84]} /><meshStandardMaterial color="#59615e" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-30, -0.14, -11]}>
        <planeGeometry args={[8, 54]} /><meshStandardMaterial color="#59615e" roughness={1} />
      </mesh>
      {/* Pedestrian promenades */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.12, 25]}>
        <planeGeometry args={[85, 5]} /><meshStandardMaterial color="#d4cbb8" roughness={1} />
      </mesh>
      {/* Parking fields around retail and conference destinations */}
      <ParkingArea position={[-37, 0, 17]} width={38} depth={25} />
      <ParkingArea position={[4, 0, 36]} width={50} depth={17} rows={1} />
      <ParkingArea position={[50, 0, 18]} width={31} depth={22} />
      <ParkingArea position={[-39, 0, -47]} width={31} depth={13} rows={1} />
      <MallComplex selected={selected === 'mall'} onSelect={() => setSelected('mall')} />
      <ConferenceCentre selected={selected === 'conference'} onSelect={() => setSelected('conference')} />
      {officePositions.map((position, i) => (
        <OfficeBlock key={i} position={position} index={i} selected={selected === \`office-\${i + 1}\`} onSelect={() => setSelected(\`office-\${i + 1}\`)} />
      ))}
      {/* Landscaped islands and palm-lined pedestrian edges */}
      {trees.map(([x, z], i) => <Tree key={i} position={[x, 0, z]} palm={i % 4 === 0} />)}
      {Array.from({ length: 14 }).map((_, i) => <Tree key={\`front-palm-\${i}\`} position={[-29 + i * 4.5, 0, 27]} palm />)}
    </group>
  );
}

function Experience({ selected, setSelected }) {
  return (
    <>
      <color attach="background" args={['#c5d0ca']} />
      <fog attach="fog" args={['#c5d0ca', 95, 190]} />
      <Sky sunPosition={[70, 80, 25]} turbidity={7} rayleigh={1.3} />
      <ambientLight intensity={1.1} />
      <directionalLight position={[35, 55, 20]} intensity={2.1} castShadow shadow-mapSize={[2048, 2048]} />
      <Site selected={selected} setSelected={setSelected} />
      <OrbitControls makeDefault minDistance={18} maxDistance={135} maxPolarAngle={Math.PI / 2.08} minPolarAngle={0.18} target={[0, 0, 0]} />
    </>
  );
}

export default function App() {
  const [selected, setSelected] = useState('mall');
  const [query, setQuery] = useState('');
  const [showDirectory, setShowDirectory] = useState(true);
  const [intro, setIntro] = useState(true);
  const [activeTab, setActiveTab] = useState('all');
  const selectedPlace = destinations.find(d => d.id === selected);
  const filtered = destinations.filter(d => (activeTab === 'all' || (activeTab === 'office' ? d.type === 'Offices' : d.id === activeTab)) && d.name.toLowerCase().includes(query.toLowerCase()));
  const focus = (id) => { setSelected(id); setShowDirectory(false); };
  return (
    <main className="app-shell">
      <Canvas dpr={[1, 1.25]} gl={{ antialias: false, powerPreference: "low-power", alpha: false }} fallback={<div className="boot-fallback"><section><small>MLIMANI CITY · 3D VIEW</small><h1>3D graphics are unavailable in this browser.</h1><p>Try opening the experience in Safari or Chrome with WebGL enabled.</p></section></div>} camera={{ position: [112, 94, 126], fov: 42 }}>
        <Experience selected={selected} setSelected={setSelected} />
      </Canvas>

      <header className="topbar">
        <a className="brand" href="#" onClick={(e) => e.preventDefault()}>
          <span className="brand-mark"><span /></span>
          <span><strong>MLIMANI CITY</strong><small>DAR ES SALAAM · TANZANIA</small></span>
        </a>
        <div className="top-center"><span className="live-dot" /> DIGITAL TWIN <i> / </i> EARLY ACCESS</div>
        <button className="top-action" onClick={() => setShowDirectory(v => !v)}><Layers3 size={15} /> DIRECTORY</button>
      </header>

      <div className="view-tag"><span>01</span> SITE OVERVIEW <b>·</b> 3D</div>

      <aside className={`directory-panel ${showDirectory ? 'visible' : 'hidden'}`}>
        <div className="panel-head">
          <div><div className="eyebrow">EXPLORE THE COMPLEX</div><h1>Find your<br/><em>destination.</em></h1></div>
          <button className="icon-btn" aria-label="Close directory" onClick={() => setShowDirectory(false)}><X size={17}/></button>
        </div>
        <div className="searchbox"><Search size={16}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search places..." /><span>⌘ K</span></div>
        <div className="filter-row">
          {['all','office','mall','conference'].map((t) => <button key={t} className={activeTab === t ? 'filter active' : 'filter'} onClick={() => setActiveTab(t)}>{t === 'all' ? 'All' : t === 'office' ? 'Offices' : t === 'mall' ? 'Mall' : 'Events'}</button>)}
        </div>
        <div className="results-label">{filtered.length} DESTINATIONS <span>SELECT TO LOCATE</span></div>
        <div className="place-list">
          {filtered.map((d) => <button className={selected === d.id ? 'place-row selected' : 'place-row'} key={d.id} onClick={() => focus(d.id)}>
            <span className="place-icon">{d.type === 'Offices' ? <Building2 size={17}/> : d.id === 'conference' ? <Ticket size={17}/> : <Utensils size={17}/>}</span>
            <span className="place-copy"><strong>{d.name}</strong><small>{d.zone} · {d.type}</small></span><ChevronRight size={16}/>
          </button>)}
        </div>
        <div className="panel-foot"><span className="foot-dot"/> SITE MODEL · EXTERIOR STUDY 0.2</div>
      </aside>

      {selectedPlace && !showDirectory && (
        <section className="place-card">
          <button className="card-close" onClick={() => setSelected(null)}><X size={15}/></button>
          <div className="eyebrow">{selectedPlace.zone}</div>
          <h2>{selectedPlace.name}</h2>
          <p>{selectedPlace.detail}</p>
          <span className="card-note">LOCATION MARKER · APPROXIMATE</span>
        </section>
      )}

      <div className="bottom-left"><span className="north">N</span><Compass size={14}/> DRAG TO ORBIT <b>·</b> SCROLL TO ZOOM</div>
      <div className="bottom-right">
        <button onClick={() => {setSelected('mall'); setShowDirectory(true);}}><LocateFixed size={15}/> RESET VIEW</button>
        <span className="coords">6°46' S&nbsp;&nbsp; 39°12' E</span>
      </div>

      {intro && <div className="intro-screen">
        <div className="intro-grid"/>
        <div className="intro-content">
          <div className="eyebrow"><span className="live-dot"/> A NEW PERSPECTIVE ON DAR ES SALAAM</div>
          <div className="intro-title">A place.<br/><em>In another dimension.</em></div>
          <p>Step inside the digital counterpart of one of Tanzania’s landmark destinations.</p>
          <button className="enter-btn" onClick={() => setIntro(false)}>ENTER THE EXPERIENCE <ChevronRight size={17}/></button>
          <div className="intro-meta"><span>MLIMANI CITY</span><span>06°46′ S / 39°12′ E</span><span>INTERACTIVE SITE MODEL</span></div>
        </div>
        <div className="intro-bottom"><span>ARCHITECTURE · COMMERCE · COMMUNITY</span><span>SCROLL TO EXPLORE <span className="scroll-line"/></span></div>
      </div>}

      <div className="prototype-stamp"><Info size={12}/> EXTERIOR RECONSTRUCTION · INDICATIVE GEOMETRY</div>
    </main>
  );
}
