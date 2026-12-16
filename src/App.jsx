import { useMemo, useRef, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Html, OrbitControls, ContactShadows, Sky } from '@react-three/drei';
import * as THREE from 'three';
import { Search, Compass, MapPin, Building2, Utensils, Ticket, Info, X, ChevronRight, RotateCcw, Layers3, LocateFixed } from 'lucide-react';

const destinations = [
  { id: 'mall', name: 'Shopping Mall', type: 'Retail', detail: 'The principal retail building at the heart of the complex.', zone: 'Mall', position: [0, 0, 0], icon: 'retail' },
  { id: 'conference', name: 'Conference Centre', type: 'Events & meetings', detail: 'A dedicated venue for conferences, meetings and events.', zone: 'Conference', position: [-25, 0, -30], icon: 'events' },
  { id: 'office-1', name: 'Office Building 01', type: 'Offices', detail: 'One of six double-storey office buildings in the office park.', zone: 'Office Park', position: [27, 0, -25], icon: 'office' },
  { id: 'office-2', name: 'Office Building 02', type: 'Offices', detail: 'One of six double-storey office buildings in the office park.', zone: 'Office Park', position: [43, 0, -25], icon: 'office' },
  { id: 'office-3', name: 'Office Building 03', type: 'Offices', detail: 'One of six double-storey office buildings in the office park.', zone: 'Office Park', position: [27, 0, -8], icon: 'office' },
  { id: 'office-4', name: 'Office Building 04', type: 'Offices', detail: 'One of six double-storey office buildings in the office park.', zone: 'Office Park', position: [43, 0, -8], icon: 'office' },
  { id: 'office-5', name: 'Office Building 05', type: 'Offices', detail: 'One of six double-storey office buildings in the office park.', zone: 'Office Park', position: [27, 0, 9], icon: 'office' },
  { id: 'office-6', name: 'Office Building 06', type: 'Offices', detail: 'One of six double-storey office buildings in the office park.', zone: 'Office Park', position: [43, 0, 9], icon: 'office' },
];

function Building({ position, size, color, label, selected, onClick, kind = 'block' }) {
  const mesh = useRef();
  const [hovered, setHovered] = useState(false);
  const height = size[1];
  return (
    <group position={position}>
      <mesh
        ref={mesh}
        position={[0, height / 2, 0]}
        castShadow receiveShadow
        onClick={(e) => { e.stopPropagation(); onClick?.(); }}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer'; }}
        onPointerOut={() => { setHovered(false); document.body.style.cursor = 'auto'; }}
      >
        <boxGeometry args={size} />
        <meshStandardMaterial color={selected ? '#d7b77a' : hovered ? '#9aaeb0' : color} roughness={0.72} metalness={0.12} />
      </mesh>
      {kind === 'mall' && (
        <>
          <mesh position={[0, height + 0.12, 0]} castShadow>
            <boxGeometry args={[size[0] * 1.015, 0.24, size[2] * 1.015]} />
            <meshStandardMaterial color="#c5b18d" roughness={0.8} />
          </mesh>
          <mesh position={[0, 2.4, size[2] / 2 + 0.04]}>
            <boxGeometry args={[size[0] * 0.62, 2.7, 0.12]} />
            <meshStandardMaterial color="#233b43" metalness={0.45} roughness={0.28} />
          </mesh>
          {[-1, 0, 1].map((n) => <mesh key={n} position={[n * size[0] * 0.25, 2.1, size[2] / 2 + 0.12]}><boxGeometry args={[0.09, 3.4, 0.08]} /><meshStandardMaterial color="#c8b48d" /></mesh>)}
        </>
      )}
      {kind === 'office' && Array.from({ length: 2 }).map((_, floor) => (
        <mesh key={floor} position={[0, 1.15 + floor * 2.05, size[2] / 2 + 0.025]}>
          <boxGeometry args={[size[0] * 0.78, 1.05, 0.06]} />
          <meshStandardMaterial color="#55747a" metalness={0.5} roughness={0.24} />
        </mesh>
      ))}
      {kind === 'conference' && (
        <mesh position={[0, height + 0.16, 0]}>
          <boxGeometry args={[size[0] * 1.02, 0.32, size[2] * 1.02]} />
          <meshStandardMaterial color="#b9a47e" />
        </mesh>
      )}
      <Html position={[0, height + 1.6, 0]} center distanceFactor={75} style={{ pointerEvents: 'none' }}>
        <div className={`scene-label ${selected ? 'active' : ''}`}>{label}</div>
      </Html>
    </group>
  );
}

function Site({ selected, setSelected }) {
  const trees = useMemo(() => {
    const items = [];
    for (let i = 0; i < 46; i++) {
      const x = Math.sin(i * 12.989) * 57;
      const z = Math.cos(i * 7.123) * 49;
      if (Math.abs(x) < 15 && Math.abs(z) < 17) continue;
      if (x > 18 && x < 52 && z > -31 && z < 14) continue;
      items.push([x, z]);
    }
    return items;
  }, []);
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.18, 0]} receiveShadow>
        <planeGeometry args={[150, 130]} />
        <meshStandardMaterial color="#59685b" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.12, 0]}>
        <planeGeometry args={[128, 108]} />
        <meshStandardMaterial color="#a5a08d" roughness={1} />
      </mesh>
      {/* Site circulation — indicative paths, not surveyed road geometry */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.07, 0]}>
        <planeGeometry args={[13, 108]} />
        <meshStandardMaterial color="#50585a" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-5, -0.065, -5]}>
        <planeGeometry args={[100, 8]} />
        <meshStandardMaterial color="#555d5d" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[23, -0.06, 20]}>
        <planeGeometry args={[75, 12]} />
        <meshStandardMaterial color="#626766" />
      </mesh>
      {/* Parking field */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-28, -0.045, 17]}>
        <planeGeometry args={[43, 24]} />
        <meshStandardMaterial color="#737979" />
      </mesh>
      {Array.from({ length: 9 }).map((_, i) => <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[-46 + i * 4.5, -0.025, 17]}><planeGeometry args={[0.12, 21]} /><meshBasicMaterial color="#d5d2c5" /></mesh>)}
      <Building position={[0, 0, 0]} size={[34, 8, 27]} color="#b6a98f" label="SHOPPING MALL" selected={selected === 'mall'} onClick={() => setSelected('mall')} kind="mall" />
      <Building position={[-25, 0, -30]} size={[25, 6, 17]} color="#b7a98c" label="CONFERENCE CENTRE" selected={selected === 'conference'} onClick={() => setSelected('conference')} kind="conference" />
      {destinations.filter(d => d.id.startsWith('office')).map((d, i) => (
        <Building key={d.id} position={d.position} size={[11, 5.5, 9]} color={i % 2 ? '#c4c0b2' : '#aaa995'} label={`OFFICE 0${i + 1}`} selected={selected === d.id} onClick={() => setSelected(d.id)} kind="office" />
      ))}
      {trees.map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh position={[0, 1.15, 0]} castShadow><cylinderGeometry args={[0.18, 0.28, 2.3, 6]} /><meshStandardMaterial color="#66513a" /></mesh>
          <mesh position={[0, 3, 0]} castShadow><coneGeometry args={[1.45, 3.4, 7]} /><meshStandardMaterial color={i % 3 ? '#526b4f' : '#657c59'} roughness={1} /></mesh>
        </group>
      ))}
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
      <Suspense fallback={null}>
        <Site selected={selected} setSelected={setSelected} />
        <Environment preset="city" />
        <ContactShadows position={[0, -0.12, 0]} opacity={0.28} scale={140} blur={2.5} far={30} />
      </Suspense>
      <OrbitControls makeDefault minDistance={18} maxDistance={135} maxPolarAngle={Math.PI / 2.08} minPolarAngle={0.18} target={[5, 0, 0]} />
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
      <Canvas shadows dpr={[1, 1.8]} camera={{ position: [82, 68, 88], fov: 42 }}>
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
        <div className="panel-foot"><span className="foot-dot"/> SITE MODEL · PROTOTYPE 0.1</div>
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

      <div className="prototype-stamp"><Info size={12}/> RECONSTRUCTION PROTOTYPE · NOT A SURVEY MODEL</div>
    </main>
  );
}
