import React from 'react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import { Canvas } from '@react-three/fiber';
import { Html, OrbitControls, Sky } from '@react-three/drei';
import { Search, Compass, MapPin, Building2, Utensils, Ticket, Info, X, ChevronRight, RotateCcw, Layers3, LocateFixed } from 'lucide-react';
import { Vector3 } from 'three';

const destinations = [
  { id: 'mall', name: 'Shopping Mall', type: 'Retail', detail: 'Tanzania’s first indoor air-conditioned shopping mall, opened in November 2006. The official site describes approximately 30,000 m² of retail space.', zone: 'Mall', position: [0, 0, 0], icon: 'retail', facts: ['Approx. 30,000 m² (official property information)', 'Opened November 2006', 'MDS Architecture documents a 10,000 m² Phase 2 addition to an existing 20,000 m² centre', 'Single-storey massing in this model is indicative, not a measured footprint'] },
  { id: 'conference', name: 'Conference Centre', type: 'Events & meetings', detail: 'A separate conference and events facility within the Mlimani City complex. The public site provides dedicated venue and floor-plan information.', zone: 'Conference', position: [-104, 0, 28], icon: 'events', facts: ['Dedicated conference halls and meeting facilities', 'Separate facility from the retail mall', 'Exact external dimensions are not publicly verified'] },
  { id: 'office-1', name: 'Office Building 01', type: 'Offices', detail: 'One of six double-storey A-grade office buildings in the Mlimani City Office Park.', zone: 'Office Park', position: [-225, 0, -48], icon: 'office', facts: ['Six double-storey A-grade buildings', 'Owner reporting describes approximately 2,600 m² per building and 90 parking bays per building', 'The official office-park page gives approximately 15,000 m² total lettable space', 'Exact footprints, orientation and tenant allocation remain unverified'] },
  { id: 'office-2', name: 'Office Building 02', type: 'Offices', detail: 'One of six double-storey A-grade office buildings in the Mlimani City Office Park.', zone: 'Office Park', position: [-170, 0, -48], icon: 'office', facts: ['Part of the six-building A-grade office park', 'Owner reporting describes approximately 2,600 m² per building and 90 parking bays per building', 'Exact footprint and tenant allocation are not publicly verified'] },
  { id: 'office-3', name: 'Office Building 03', type: 'Offices', detail: 'One of six double-storey A-grade office buildings in the Mlimani City Office Park.', zone: 'Office Park', position: [-225, 0, -7], icon: 'office', facts: ['Part of the six-building A-grade office park', 'Owner reporting describes approximately 2,600 m² per building and 90 parking bays per building', 'Exact footprint and tenant allocation are not publicly verified'] },
  { id: 'office-4', name: 'Office Building 04', type: 'Offices', detail: 'One of six double-storey A-grade office buildings in the Mlimani City Office Park.', zone: 'Office Park', position: [-170, 0, -7], icon: 'office', facts: ['Part of the six-building office park', 'Office park totals approximately 15,000 m² lettable space', 'Exact tenant allocation and footprint are not publicly verified'] },
  { id: 'office-5', name: 'Office Building 05', type: 'Offices', detail: 'One of six double-storey A-grade office buildings in the Mlimani City Office Park.', zone: 'Office Park', position: [-225, 0, 34], icon: 'office', facts: ['Part of the six-building office park', 'Office park totals approximately 15,000 m² lettable space', 'Exact tenant allocation and footprint are not publicly verified'] },
  { id: 'office-6', name: 'Office Building 06', type: 'Offices', detail: 'One of six double-storey A-grade office buildings in the Mlimani City Office Park.', zone: 'Office Park', position: [-170, 0, 34], icon: 'office', facts: ['Part of the six-building office park', 'Office park totals approximately 15,000 m² lettable space', 'Exact tenant allocation and footprint are not publicly verified'] },
  // Historical tenant references from Turnstar Holdings Annual Report 2023.
  { id: 'tenant-mr-price', name: 'Mr Price', type: 'Fashion & apparel', detail: 'Named in Turnstar Holdings’ 2023 annual report. This is a historical tenant reference; current occupancy and exact unit location have not been independently verified.', zone: 'Mall tenant record', position: [0, 0, 0], icon: 'tenant', facts: ['Source: Turnstar Holdings Annual Report 2023', 'Historical directory reference, not a live tenancy confirmation', 'Exact shop / office unit is not mapped in this reconstruction'] },
  { id: 'tenant-woolworths', name: 'Woolworths', type: 'Department store', detail: 'Named in Turnstar Holdings’ 2023 annual report. This is a historical tenant reference; current occupancy and exact unit location have not been independently verified.', zone: 'Mall tenant record', position: [0, 0, 0], icon: 'tenant', facts: ['Source: Turnstar Holdings Annual Report 2023', 'Historical directory reference, not a live tenancy confirmation', 'Exact shop / office unit is not mapped in this reconstruction'] },
  { id: 'tenant-mr-discount', name: 'Mr Discount', type: 'Anchor retailer', detail: 'Named in Turnstar Holdings’ 2023 annual report. This is a historical tenant reference; current occupancy and exact unit location have not been independently verified.', zone: 'Mall tenant record', position: [0, 0, 0], icon: 'tenant', facts: ['Source: Turnstar Holdings Annual Report 2023', 'Historical directory reference, not a live tenancy confirmation', 'Exact shop / office unit is not mapped in this reconstruction'] },
  { id: 'tenant-shoppers', name: 'Shoppers Supermarket', type: 'Supermarket', detail: 'Named in Turnstar Holdings’ 2023 annual report. This is a historical tenant reference; current occupancy and exact unit location have not been independently verified.', zone: 'Mall tenant record', position: [0, 0, 0], icon: 'tenant', facts: ['Source: Turnstar Holdings Annual Report 2023', 'Historical directory reference, not a live tenancy confirmation', 'Exact shop / office unit is not mapped in this reconstruction'] },
  { id: 'tenant-splash', name: 'Splash', type: 'Fashion & apparel', detail: 'Named in Turnstar Holdings’ 2023 annual report. This is a historical tenant reference; current occupancy and exact unit location have not been independently verified.', zone: 'Mall tenant record', position: [0, 0, 0], icon: 'tenant', facts: ['Source: Turnstar Holdings Annual Report 2023', 'Historical directory reference, not a live tenancy confirmation', 'Exact shop / office unit is not mapped in this reconstruction'] },
  { id: 'tenant-baby-shop', name: 'Baby Shop', type: 'Children & family', detail: 'Named in Turnstar Holdings’ 2023 annual report. This is a historical tenant reference; current occupancy and exact unit location have not been independently verified.', zone: 'Mall tenant record', position: [0, 0, 0], icon: 'tenant', facts: ['Source: Turnstar Holdings Annual Report 2023', 'Historical directory reference, not a live tenancy confirmation', 'Exact shop / office unit is not mapped in this reconstruction'] },
  { id: 'tenant-red-tag', name: 'Red Tag', type: 'Fashion & apparel', detail: 'Named in Turnstar Holdings’ 2023 annual report. This is a historical tenant reference; current occupancy and exact unit location have not been independently verified.', zone: 'Mall tenant record', position: [0, 0, 0], icon: 'tenant', facts: ['Source: Turnstar Holdings Annual Report 2023', 'Historical directory reference, not a live tenancy confirmation', 'Exact shop / office unit is not mapped in this reconstruction'] },
  { id: 'tenant-samsung', name: 'Samsung', type: 'Electronics', detail: 'Named in Turnstar Holdings’ 2023 annual report. This is a historical tenant reference; current occupancy and exact unit location have not been independently verified.', zone: 'Mall tenant record', position: [0, 0, 0], icon: 'tenant', facts: ['Source: Turnstar Holdings Annual Report 2023', 'Historical directory reference, not a live tenancy confirmation', 'Exact shop / office unit is not mapped in this reconstruction'] },
  { id: 'tenant-lg', name: 'LG', type: 'Electronics', detail: 'Named in Turnstar Holdings’ 2023 annual report. This is a historical tenant reference; current occupancy and exact unit location have not been independently verified.', zone: 'Mall tenant record', position: [0, 0, 0], icon: 'tenant', facts: ['Source: Turnstar Holdings Annual Report 2023', 'Historical directory reference, not a live tenancy confirmation', 'Exact shop / office unit is not mapped in this reconstruction'] },
  { id: 'tenant-lc-waikiki', name: 'LC Waikiki', type: 'Fashion & apparel', detail: 'Named in Turnstar Holdings’ 2023 annual report. This is a historical tenant reference; current occupancy and exact unit location have not been independently verified.', zone: 'Mall tenant record', position: [0, 0, 0], icon: 'tenant', facts: ['Source: Turnstar Holdings Annual Report 2023', 'Historical directory reference, not a live tenancy confirmation', 'Exact shop / office unit is not mapped in this reconstruction'] },
  { id: 'tenant-ttcl', name: 'TTCL', type: 'Telecommunications', detail: 'Named in Turnstar Holdings’ 2023 annual report. This is a historical tenant reference; current occupancy and exact unit location have not been independently verified.', zone: 'Mall tenant record', position: [0, 0, 0], icon: 'tenant', facts: ['Source: Turnstar Holdings Annual Report 2023', 'Historical directory reference, not a live tenancy confirmation', 'Exact shop / office unit is not mapped in this reconstruction'] },
  { id: 'tenant-airtel', name: 'Airtel', type: 'Telecommunications', detail: 'Named in Turnstar Holdings’ 2023 annual report. This is a historical tenant reference; current occupancy and exact unit location have not been independently verified.', zone: 'Mall tenant record', position: [0, 0, 0], icon: 'tenant', facts: ['Source: Turnstar Holdings Annual Report 2023', 'Historical directory reference, not a live tenancy confirmation', 'Exact shop / office unit is not mapped in this reconstruction'] },
  { id: 'tenant-vodacom', name: 'Vodacom', type: 'Telecommunications', detail: 'Named in Turnstar Holdings’ 2023 annual report. This is a historical tenant reference; current occupancy and exact unit location have not been independently verified.', zone: 'Mall tenant record', position: [0, 0, 0], icon: 'tenant', facts: ['Source: Turnstar Holdings Annual Report 2023', 'Historical directory reference, not a live tenancy confirmation', 'Exact shop / office unit is not mapped in this reconstruction'] },
  { id: 'tenant-tigo', name: 'Tigo', type: 'Telecommunications', detail: 'Named in Turnstar Holdings’ 2023 annual report. This is a historical tenant reference; current occupancy and exact unit location have not been independently verified.', zone: 'Mall tenant record', position: [0, 0, 0], icon: 'tenant', facts: ['Source: Turnstar Holdings Annual Report 2023', 'Historical directory reference, not a live tenancy confirmation', 'Exact shop / office unit is not mapped in this reconstruction'] },
  { id: 'tenant-crdb', name: 'CRDB Bank', type: 'Banking & finance', detail: 'Named in Turnstar Holdings’ 2023 annual report. This is a historical tenant reference; current occupancy and exact unit location have not been independently verified.', zone: 'Mall tenant record', position: [0, 0, 0], icon: 'tenant', facts: ['Source: Turnstar Holdings Annual Report 2023', 'Historical directory reference, not a live tenancy confirmation', 'Exact shop / office unit is not mapped in this reconstruction'] },
  { id: 'tenant-nmb', name: 'NMB Bank', type: 'Banking & finance', detail: 'Named in Turnstar Holdings’ 2023 annual report. This is a historical tenant reference; current occupancy and exact unit location have not been independently verified.', zone: 'Mall tenant record', position: [0, 0, 0], icon: 'tenant', facts: ['Source: Turnstar Holdings Annual Report 2023', 'Historical directory reference, not a live tenancy confirmation', 'Exact shop / office unit is not mapped in this reconstruction'] },
  { id: 'tenant-kcb', name: 'KCB Bank', type: 'Banking & finance', detail: 'Named in Turnstar Holdings’ 2023 annual report. This is a historical tenant reference; current occupancy and exact unit location have not been independently verified.', zone: 'Mall tenant record', position: [0, 0, 0], icon: 'tenant', facts: ['Source: Turnstar Holdings Annual Report 2023', 'Historical directory reference, not a live tenancy confirmation', 'Exact shop / office unit is not mapped in this reconstruction'] },
  { id: 'tenant-exim', name: 'Exim Bank', type: 'Banking & finance', detail: 'Named in Turnstar Holdings’ 2023 annual report. This is a historical tenant reference; current occupancy and exact unit location have not been independently verified.', zone: 'Mall tenant record', position: [0, 0, 0], icon: 'tenant', facts: ['Source: Turnstar Holdings Annual Report 2023', 'Historical directory reference, not a live tenancy confirmation', 'Exact shop / office unit is not mapped in this reconstruction'] },
  { id: 'tenant-twiga', name: 'Twiga Bank', type: 'Banking & finance', detail: 'Named in Turnstar Holdings’ 2023 annual report. This is a historical tenant reference; current occupancy and exact unit location have not been independently verified.', zone: 'Mall tenant record', position: [0, 0, 0], icon: 'tenant', facts: ['Source: Turnstar Holdings Annual Report 2023', 'Historical directory reference, not a live tenancy confirmation', 'Exact shop / office unit is not mapped in this reconstruction'] },
  { id: 'tenant-dtb', name: 'Diamond Trust Bank', type: 'Banking & finance', detail: 'Named in Turnstar Holdings’ 2023 annual report. This is a historical tenant reference; current occupancy and exact unit location have not been independently verified.', zone: 'Mall tenant record', position: [0, 0, 0], icon: 'tenant', facts: ['Source: Turnstar Holdings Annual Report 2023', 'Historical directory reference, not a live tenancy confirmation', 'Exact shop / office unit is not mapped in this reconstruction'] },
  { id: 'tenant-tib', name: 'TIB Development Bank', type: 'Banking & finance', detail: 'Named in Turnstar Holdings’ 2023 annual report. This is a historical tenant reference; current occupancy and exact unit location have not been independently verified.', zone: 'Mall tenant record', position: [0, 0, 0], icon: 'tenant', facts: ['Source: Turnstar Holdings Annual Report 2023', 'Historical directory reference, not a live tenancy confirmation', 'Exact shop / office unit is not mapped in this reconstruction'] },
  { id: 'tenant-ison', name: 'Ison Xperiences Tanzania', type: 'Office Park tenant', detail: 'Named in Turnstar Holdings’ 2023 annual report. This is a historical tenant reference; current occupancy and exact unit location have not been independently verified.', zone: 'Office Park tenant record', position: [117, 0, -17], icon: 'tenant', facts: ['Source: Turnstar Holdings Annual Report 2023', 'Historical directory reference, not a live tenancy confirmation', 'Exact shop / office unit is not mapped in this reconstruction'] },
  { id: 'tenant-benjamin-mkapa', name: 'Benjamin Mkapa Foundation', type: 'Office Park tenant', detail: 'Named in Turnstar Holdings’ 2023 annual report. This is a historical tenant reference; current occupancy and exact unit location have not been independently verified.', zone: 'Office Park tenant record', position: [117, 0, -17], icon: 'tenant', facts: ['Source: Turnstar Holdings Annual Report 2023', 'Historical directory reference, not a live tenancy confirmation', 'Exact shop / office unit is not mapped in this reconstruction'] },
  { id: 'tenant-hjfmri', name: 'HJFMRI (Walter Reed Program Tanzania)', type: 'Office Park tenant', detail: 'Named in Turnstar Holdings’ 2023 annual report. This is a historical tenant reference; current occupancy and exact unit location have not been independently verified.', zone: 'Office Park tenant record', position: [117, 0, -17], icon: 'tenant', facts: ['Source: Turnstar Holdings Annual Report 2023', 'Historical directory reference, not a live tenancy confirmation', 'Exact shop / office unit is not mapped in this reconstruction'] },
  { id: 'tenant-home-city', name: 'Home City', type: 'Retail / home goods', detail: 'Named in Turnstar Holdings’ 2023 annual report. This is a historical tenant reference; current occupancy and exact unit location have not been independently verified.', zone: 'Office Park tenant record', position: [117, 0, -17], icon: 'tenant', facts: ['Source: Turnstar Holdings Annual Report 2023', 'Historical directory reference, not a live tenancy confirmation', 'Exact shop / office unit is not mapped in this reconstruction'] },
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
  const stone = '#b5a58b';
  const warmStone = '#c8b99d';
  const charcoal = '#263237';
  return (
    <group position={[0, 0, 0]} scale={[1.2, 1, 1.2]}>
      {/* Broad, low-rise retail massing. Exact footprint and floor count remain unverified. */}
      <mesh position={[0, 6.2, 0]} castShadow receiveShadow onClick={onSelect}>
        <boxGeometry args={[116, 12.4, 76]} />
        <meshStandardMaterial color="#d8d2c3" roughness={0.86} />
      </mesh>
      {/* Long parapet and shallow overhanging roof edge */}
      <mesh position={[0, 12.65, 0]} castShadow>
        <boxGeometry args={[119, 0.75, 79]} />
        <meshStandardMaterial color="#eee9dc" roughness={0.72} />
      </mesh>
      <mesh position={[0, 11.95, 0]} castShadow>
        <boxGeometry args={[117, 0.22, 77]} />
        <meshStandardMaterial color="#8c8d83" roughness={0.75} />
      </mesh>
      {/* Front elevation: a sequence of retail bays, glazed shopfronts and stone piers */}
      <FacadeGlass position={[0, 3.35, 38.25]} width={104} height={5.3} panes={28} tint="#314b50" />
      {/* Repeated shallow shop canopies give the public frontage a human scale. */}
      {Array.from({length:14}).map((_,i)=><group key={'retail-canopy-'+i} position={[-48+i*7.4,0,0]}>
        <mesh position={[0,6.1,41.0]} castShadow><boxGeometry args={[6.4,.22,4.4]}/><meshStandardMaterial color={i%2===0?'#d8d0bf':'#b9ad97'} roughness={.68}/></mesh>
        <mesh position={[0,5.96,43.05]}><boxGeometry args={[6.05,.08,.08]}/><meshStandardMaterial color="#6b7770" metalness={.45}/></mesh>
      </group>)}
      <FacadeGlass position={[0, 9.15, 38.25]} width={104} height={3.2} panes={24} tint="#53666a" />
      {Array.from({ length: 15 }).map((_, i) => (
        <mesh key={i} position={[-52 + i * 7.45, 3.55, 38.65]}>
          <boxGeometry args={[0.62, 7.4, 0.8]} />
          <meshStandardMaterial color={i % 3 === 0 ? stone : warmStone} roughness={0.9} />
        </mesh>
      ))}
      {/* Actual retail names visible in Turnstar's Mlimani entrance photographs.
          The sign order is a visual reference, not a verified unit schedule. */}
      <group position={[-34,0,39.45]}>
        <mesh position={[0,5.8,0]}><boxGeometry args={[24,10.8,1.1]}/><meshStandardMaterial color="#f0eee7" roughness={.82}/></mesh>
        <mesh position={[0,3.2,.62]}><boxGeometry args={[21,5.4,.12]}/><meshStandardMaterial color="#304a50" metalness={.28} roughness={.24}/></mesh>
        <Html position={[0,7.9,.72]} center distanceFactor={100} style={{pointerEvents:'none'}}><div className="anchor-sign nmb">NMB · S.H.AMON</div></Html>
        <Html position={[0,5.6,.72]} center distanceFactor={100} style={{pointerEvents:'none'}}><div className="anchor-sign bank">BANKING</div></Html>
      </group>
      <group position={[38,0,39.45]}>
        <mesh position={[0,5.8,0]}><boxGeometry args={[35,10.8,1.1]}/><meshStandardMaterial color="#f0eee7" roughness={.82}/></mesh>
        <mesh position={[0,3.2,.62]}><boxGeometry args={[32,5.4,.12]}/><meshStandardMaterial color="#304a50" metalness={.28} roughness={.24}/></mesh>
        <Html position={[0,8.0,.72]} center distanceFactor={100} style={{pointerEvents:'none'}}><div className="anchor-sign danube">DANUBE HOME</div></Html>
        <Html position={[0,5.5,.72]} center distanceFactor={100} style={{pointerEvents:'none'}}><div className="anchor-sign tecno">TECNO</div></Html>
      </group>
      {/* Textured stone-clad retail piers and dark sign fascia */}
      {[-48, -24, 24, 48].map(x => (
        <mesh key={x} position={[x, 5.7, 39.1]}>
          <boxGeometry args={[4.2, 10.8, 1.25]} />
          <meshStandardMaterial color={stone} roughness={0.96} />
        </mesh>
      ))}
      <mesh position={[0, 7.1, 39.25]}>
        <boxGeometry args={[20, 3.3, 1.4]} />
        <meshStandardMaterial color={charcoal} roughness={0.58} />
      </mesh>
      <Html position={[0, 7.15, 40.1]} center distanceFactor={110} style={{ pointerEvents: 'none' }}>
        <div className="mall-sign">MLIMANI CITY MALL</div>
      </Html>
      {/* Main glazed entrance recessed behind a dark architectural portal */}
      <mesh position={[0, 4.1, 40.15]} castShadow>
        <boxGeometry args={[16, 7.6, 0.55]} />
        <meshStandardMaterial color="#202b30" roughness={0.55} />
      </mesh>
      <FacadeGlass position={[0, 3.65, 40.48]} width={12.5} height={6.3} panes={6} tint="#182f38" />
      <mesh position={[0, 7.55, 42.4]} castShadow>
        <boxGeometry args={[22, 0.48, 5.2]} />
        <meshStandardMaterial color="#f0ece1" roughness={0.62} />
      </mesh>
      {/* Light metal entrance canopy: fine repeated rafters rather than a solid block */}
      {Array.from({ length: 13 }).map((_, i) => (
        <mesh key={i} position={[-9.6 + i * 1.6, 7.86, 42.2]}>
          <boxGeometry args={[0.09, 0.12, 5.4]} />
          <meshStandardMaterial color="#7b8580" metalness={0.62} roughness={0.32} />
        </mesh>
      ))}
      {[-9, 9].map(x => <mesh key={x} position={[x, 3.8, 41.9]}><cylinderGeometry args={[0.48, 0.48, 7.4, 20]} /><meshStandardMaterial color="#9da4a1" metalness={0.62} roughness={0.28} /></mesh>)}
      {/* Central roofline lattice and projecting entrance canopy visible in the owner's facade photographs. */}
      {Array.from({length:13}).map((_,i)=><mesh key={'roof-lattice'+i} position={[-10+i*1.7,13.25,40.5]}><boxGeometry args={[.1,.16,8.5]}/><meshStandardMaterial color="#aab0aa" metalness={.7} roughness={.3}/></mesh>)}
      <mesh position={[0,13.25,36.4]}><boxGeometry args={[22,.16,.16]}/><meshStandardMaterial color="#aab0aa" metalness={.7} roughness={.3}/></mesh>
      <mesh position={[0,13.25,44.6]}><boxGeometry args={[22,.16,.16]}/><meshStandardMaterial color="#aab0aa" metalness={.7} roughness={.3}/></mesh>
      {/* Side elevations retain continuous glazing and stone end walls */}
      <FacadeGlass position={[58.2, 3.25, 0]} width={67} height={4.8} panes={18} tint="#3b5559" />
      <FacadeGlass position={[-58.2, 3.25, 0]} width={67} height={4.8} panes={18} tint="#3b5559" />
      {[-34, -17, 0, 17, 34].map(z => <mesh key={z} position={[58.55, 5.8, z]}><boxGeometry args={[0.7, 10.6, 3.2]} /><meshStandardMaterial color={warmStone} roughness={0.95} /></mesh>)}
      {/* Roof plant and screened service structures */}
      <mesh position={[35, 13.5, -18]} castShadow><boxGeometry args={[20, 1.8, 17]} /><meshStandardMaterial color="#b9b4a7" roughness={0.9} /></mesh>
      <mesh position={[-31, 13.2, -12]}><boxGeometry args={[22, 1.1, 11]} /><meshStandardMaterial color="#c4c0b3" roughness={0.9} /></mesh>
      {selected && <Html position={[0, 16.2, 0]} center distanceFactor={115} style={{ pointerEvents: 'none' }}>
        <div className="scene-label active">SHOPPING MALL</div>
      </Html>}
    </group>
  );
}

function OfficeBlock({ position, index, selected, onSelect }) {
  const width = 40;
  const depth = 32.5;
  const height = 8.6;
  const stone = index % 2 ? '#c5b99f' : '#b7aa91';
  return (
    <group position={position}>
      {/* Two-storey A-grade office block; dimensions are area-informed, not surveyed. */}
      <mesh position={[0, height / 2, 0]} castShadow receiveShadow onClick={onSelect}>
        <boxGeometry args={[width, height, depth]} />
        <meshStandardMaterial color={selected ? '#d6bd91' : '#d0c9b9'} roughness={0.86} />
      </mesh>
      <mesh position={[0, height + 0.2, 0]} castShadow>
        <boxGeometry args={[width + 1.2, 0.4, depth + 1.2]} />
        <meshStandardMaterial color="#343c3b" roughness={0.68} />
      </mesh>
      {/* Shallow dark pitched roof and generous eaves, matching the office-park exterior reference. */}
      <mesh position={[0,height+.95,depth/4]} rotation={[.18,0,0]} castShadow>
        <boxGeometry args={[width+2,.28,depth/2+2]}/>
        <meshStandardMaterial color="#4b504c" roughness={.72}/>
      </mesh>
      <mesh position={[0,height+.95,-depth/4]} rotation={[-.18,0,0]} castShadow>
        <boxGeometry args={[width+2,.28,depth/2+2]}/>
        <meshStandardMaterial color="#4b504c" roughness={.72}/>
      </mesh>
      {/* Two continuous ribbon-window floors */}
      {[2.15, 6.05].map((y, floor) => (
        <group key={floor}>
          <FacadeGlass position={[0, y, depth / 2 + 0.12]} width={width - 3.5} height={2.05} panes={12} tint="#526a6d" />
          <FacadeGlass position={[0, y, -depth / 2 - 0.12]} width={width - 3.5} height={2.05} panes={12} tint="#526a6d" />
          <mesh position={[0, y - 1.25, depth / 2 + 0.18]}>
            <boxGeometry args={[width + 0.5, 0.32, 0.72]} />
            <meshStandardMaterial color="#d9d0bd" roughness={0.8} />
          </mesh>
        </group>
      ))}
      {/* Stone-clad end piers, characteristic of the office park photographs */}
      {[-1, 1].map(side => (
        <mesh key={side} position={[side * (width / 2 - 1.1), 4.25, depth / 2 + 0.22]}>
          <boxGeometry args={[2.1, 8.1, 0.72]} />
          <meshStandardMaterial color={stone} roughness={0.94} />
        </mesh>
      ))}
      <mesh position={[0, 0.55, depth / 2 + 0.24]}>
        <boxGeometry args={[3.6, 1.1, 0.28]} />
        <meshStandardMaterial color="#293c40" />
      </mesh>
      {/* Recessed glazed lobby and projecting entrance canopy, based on office-park photography. */}
      <FacadeGlass position={[0,2.15,depth/2+.42]} width={8.5} height={3.4} panes={4} tint="#29464b"/>
      <mesh position={[0,4.05,depth/2+1.15]} castShadow><boxGeometry args={[12,.28,2.6]}/><meshStandardMaterial color="#e4dfd2" roughness={.65}/></mesh>
      {[-5.2,5.2].map(x=><mesh key={'lobby-pier'+x} position={[x,2.1,depth/2+.7]}><boxGeometry args={[.55,4.2,.8]}/><meshStandardMaterial color="#b8a889" roughness={.9}/></mesh>)}
      {/* Shallow continuous balcony / sunshade ledges above both window bands. */}
      {[3.25,7.15].map(y=><mesh key={'shade'+y} position={[0,y,depth/2+.68]}><boxGeometry args={[width+1,.16,1.15]}/><meshStandardMaterial color="#e7e0d1" roughness={.62}/></mesh>)}
      {/* Stone end-wall fins break up the long office elevations. */}
      {[-1,1].map(side=><group key={'fin'+side}>{[-8,0,8].map(z=><mesh key={z} position={[side*(width/2+.06),4.3,z]}><boxGeometry args={[.35,8.2,.55]}/><meshStandardMaterial color="#b5a487" roughness={.94}/></mesh>)}</group>)}
      <mesh position={[0,height+1.1,0]}><boxGeometry args={[width-4,.12,depth-4]}/><meshStandardMaterial color="#7c918c" roughness={.8}/></mesh>
      <Html position={[0,1.1,depth/2+1.1]} center distanceFactor={70} style={{pointerEvents:'none'}}><div className="office-entrance">OFFICE {String(index+1).padStart(2,'0')}</div></Html>

      {selected && <Html position={[0, height + 2.2, 0]} center distanceFactor={105} style={{ pointerEvents: 'none' }}>
        <div className="scene-label active">OFFICE {String(index + 1).padStart(2, '0')}</div>
      </Html>}
    </group>
  );
}

function ConferenceCentre({ selected, onSelect }) {
  return (
    <group position={[-104, 0, 28]}>
      {/* Distinctive long, low conference building with glazed wings and stone entrance. */}
      <mesh position={[0, 4.5, 0]} castShadow receiveShadow onClick={onSelect}>
        <boxGeometry args={[76, 9, 56]} />
        <meshStandardMaterial color="#d5d0c3" roughness={0.84} />
      </mesh>
      {/* Broad shallow sloping white roof, matching the published exterior photographs. */}
      <mesh position={[0, 9.3, 0]} rotation={[0.035, 0, -0.035]} castShadow>
        <boxGeometry args={[80, 0.9, 60]} />
        <meshStandardMaterial color="#f0eee5" roughness={0.55} />
      </mesh>
      {/* Deep glass curtain wall across the front and side elevations */}
      <FacadeGlass position={[-22, 4.0, 28.2]} width={29} height={6.3} panes={12} tint="#526d70" />
      <FacadeGlass position={[22, 4.0, 28.2]} width={29} height={6.3} panes={12} tint="#526d70" />
      <FacadeGlass position={[-38.2, 4.0, 0]} width={54} height={6.1} panes={18} tint="#526d70" />
      <FacadeGlass position={[38.2, 4.0, 0]} width={54} height={6.1} panes={18} tint="#526d70" />
      {/* A secondary perpendicular wing gives the conference building its photographed, articulated plan. */}
      <group position={[-13,0,-25]}>
        <mesh position={[0,4.1,0]} castShadow><boxGeometry args={[50,8.2,22]}/><meshStandardMaterial color="#d8d4c8" roughness={.84}/></mesh>
        <mesh position={[0,8.45,0]} castShadow><boxGeometry args={[52,.55,24]}/><meshStandardMaterial color="#e8e6dc" roughness={.6}/></mesh>
        <FacadeGlass position={[0,3.9,11.15]} width={42} height={5.8} panes={16} tint="#5b7777"/>
        {[-22,22].map(x=><mesh key={x} position={[x,4.1,11.7]}><boxGeometry args={[1.4,7.7,.9]}/><meshStandardMaterial color="#b6a17f" roughness={.92}/></mesh>)}
      </group>
      {/* Roof overhang and structural columns create a recognisable conference arrival porch. */}
      <mesh position={[0,7.2,35.2]} castShadow><boxGeometry args={[30,.5,13]}/><meshStandardMaterial color="#eeeae0" roughness={.56}/></mesh>
      {[-12,-6,6,12].map(x=><mesh key={'porch'+x} position={[x,3.5,35.2]}><cylinderGeometry args={[.2,.22,7,12]}/><meshStandardMaterial color="#c7c5bb" metalness={.25} roughness={.45}/></mesh>)}
      {/* Central warm stone-clad identity wall */}
      <mesh position={[0, 4.5, 29.1]} castShadow>
        <boxGeometry args={[17, 8.2, 1.9]} />
        <meshStandardMaterial color="#b49f7d" roughness={0.98} />
      </mesh>
      {Array.from({ length: 5 }).map((_, i) => <mesh key={i} position={[-6.4 + i * 3.2, 4.5, 30.12]}><boxGeometry args={[0.08, 7.8, 0.06]} /><meshStandardMaterial color="#d2c2a2" /></mesh>)}
      <Html position={[0, 5.2, 30.3]} center distanceFactor={100} style={{ pointerEvents: 'none' }}>
        <div className="conference-sign">MLIMANI CITY<br/>CONFERENCE CENTRE</div>
      </Html>
      {/* Canopied drop-off and flagpole approach */}
      <mesh position={[0, 7.2, 35.2]} castShadow>
        <boxGeometry args={[27, 0.55, 12]} />
        <meshStandardMaterial color="#f0ede4" roughness={0.58} />
      </mesh>
      {[-12, -6, 6, 12].map(x => <mesh key={x} position={[x, 3.4, 35.1]}><boxGeometry args={[0.38, 6.8, 0.38]} /><meshStandardMaterial color="#e2ddd0" /></mesh>)}
      {selected && <Html position={[0, 12.2, 0]} center distanceFactor={105} style={{ pointerEvents: 'none' }}>
        <div className="scene-label active">CONFERENCE CENTRE</div>
      </Html>}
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
        <mesh key={`row-${i}`} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.016, -depth / 2 + 4 + i * 8]}>
          <planeGeometry args={[width - 1, 0.12]} />
          <meshBasicMaterial color="#d6d2c4" />
        </mesh>
      ))}
    </group>
  );
}

function ParkedCar({position=[0,0,0],color='#d8d9d5',rotation=0}) {
  return <group position={position} rotation={[0,rotation,0]}>
    <mesh position={[0,.72,0]} castShadow><boxGeometry args={[2.05,1.05,4.25]}/><meshStandardMaterial color={color} metalness={.22} roughness={.38}/></mesh>
    <mesh position={[0,1.38,-.12]}><boxGeometry args={[1.72,.62,2.05]}/><meshStandardMaterial color="#5a7377" metalness={.48} roughness={.22}/></mesh>
    {[-1,1].flatMap(side=>[-1.35,1.35].map(z=><mesh key={side+'-'+z} position={[side*1.02,.42,z]} rotation={[0,0,Math.PI/2]}><cylinderGeometry args={[.36,.36,.18,14]}/><meshStandardMaterial color="#252a2b"/></mesh>))}
    <mesh position={[0,.4,2.14]}><boxGeometry args={[1.7,.22,.08]}/><meshBasicMaterial color="#f6eee0"/></mesh>
  </group>;
}

function SiteLamp({ position }) {
  return <group position={position}>
    <mesh position={[0,3.2,0]} castShadow><cylinderGeometry args={[.11,.16,6.4,8]}/><meshStandardMaterial color="#38423e" metalness={.55} roughness={.4}/></mesh>
    <mesh position={[0,6.35,.55]}><boxGeometry args={[.22,.16,1.25]}/><meshStandardMaterial color="#38423e" metalness={.55}/></mesh>
    <mesh position={[0,6.2,1.08]}><boxGeometry args={[.72,.16,.46]}/><meshStandardMaterial color="#e7d8ad" emissive="#d4b77b" emissiveIntensity={.22}/></mesh>
  </group>;
}

function ContextBuilding({position,width=28,depth=22,height=7,roof='#8d7660',wall='#a79f8d'}) {
  return <group position={position}>
    <mesh position={[0,height/2,0]} castShadow><boxGeometry args={[width,height,depth]}/><meshStandardMaterial color={wall} roughness={.92}/></mesh>
    <mesh position={[0,height+.22,0]} castShadow><boxGeometry args={[width+1,.44,depth+1]}/><meshStandardMaterial color={roof} roughness={.86}/></mesh>
    {[-1,1].map(side=><mesh key={side} position={[side*(width/2+.015),height*.48,0]}><boxGeometry args={[.04,height*.62,depth*.48]}/><meshStandardMaterial color="#536568" roughness={.4}/></mesh>)}
  </group>;
}

function Site({ selected, setSelected }) {
  const trees = useMemo(() => {
    const points = [
      [-57, -37], [-54, -25], [-55, 3], [-52, 28], [-44, 39], [-28, 42], [-10, 42], [12, 42], [30, 39], [53, 31],
      [62, 15], [62, -7], [60, -31], [45, -42], [25, -44], [2, -44], [-23, -43], [-45, -40],
      [-24, 23], [-30, 24], [25, 27], [31, 28], [50, -3], [52, 5], [-51, 13], [-48, 17],
      [-12, 29], [7, 30], [18, -36], [8, -37], [-44, -8], [-48, -2],
      [-250,-112],[-250,-72],[-250,-32],[-250,8],[-250,48],[-250,88],
      [-222,-112],[-185,-112],[-148,-112],[-111,-112],[-74,-112],
      [-214,75],[-181,75],[-148,75],[-58,82],[ -18,82],[22,82],[62,82],[102,82]
    ];
    return points;
  }, []);
  const officePositions = [
    [-225, 0, -48], [-170, 0, -48],
    [-225, 0, -7], [-170, 0, -7],
    [-225, 0, 34], [-170, 0, 34]
  ];
  return (
    <group>
      {/* Landscape/site ground. Circulation is indicative, not surveyed. */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.32, 0]} receiveShadow>
        <planeGeometry args={[560, 360]} />
        <meshStandardMaterial color="#52634f" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.23, 0]}>
        <planeGeometry args={[520, 320]} />
        <meshStandardMaterial color="#b6b09e" roughness={1} />
      </mesh>
      {/* Main access road and internal drives */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.16, 91]}>
        <planeGeometry args={[500, 18]} /><meshStandardMaterial color="#444e4e" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.105, 81.5]}>
        <planeGeometry args={[500, 2.2]} /><meshStandardMaterial color="#d1c8b7" roughness={1} />
      </mesh>
      {Array.from({length:24}).map((_,i)=><mesh key={'road-dash-'+i} rotation={[-Math.PI/2,0,0]} position={[-230+i*20,-0.145,91]}>
        <planeGeometry args={[8,.18]}/><meshBasicMaterial color="#e2dfd4"/>
      </mesh>)}
      {Array.from({length:13}).map((_,i)=><Tree key={'road-tree-'+i} position={[-228+i*38,0,112]} />)}
      {/* Road crossing, kerbs and a second pedestrian verge along Sam Nujoma Road. */}
      <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.09,101]}>
        <planeGeometry args={[500,2.4]}/><meshStandardMaterial color="#c8beab" roughness={1}/>
      </mesh>
      {Array.from({length:9}).map((_,i)=><mesh key={'crossing-'+i} rotation={[-Math.PI/2,0,0]} position={[-10+i*2.5,-.035,91]}>
        <planeGeometry args={[1.4,8]}/><meshBasicMaterial color="#e8e4d8"/>
      </mesh>)}
      {[-190,-125,-60,5,70,135,200].map((x,i)=><SiteLamp key={'road-lamp-'+i} position={[x,0,83]}/>)}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[48, -0.15, 8]}>
        <planeGeometry args={[240, 8]} /><meshStandardMaterial color="#59615e" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-155, -0.145, -5]}>
        <planeGeometry args={[9, 170]} /><meshStandardMaterial color="#59615e" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-75, -0.14, -11]}>
        <planeGeometry args={[9, 120]} /><meshStandardMaterial color="#59615e" roughness={1} />
      </mesh>
      {/* Pedestrian promenades */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.12, 51]}>
        <planeGeometry args={[130, 6]} /><meshStandardMaterial color="#d4cbb8" roughness={1} />
      </mesh>
      {/* Parking fields around retail and conference destinations */}
      <ParkingArea position={[-77, 0, 53]} width={72} depth={34} />
      <ParkingArea position={[0, 0, 70]} width={100} depth={22} rows={1} />
      <ParkingArea position={[83, 0, 55]} width={54} depth={32} />
      <ParkingArea position={[-104, 0, 73]} width={48} depth={20} rows={1} />
      {/* Office park parking court and access loop; site alignment remains indicative. */}
      <ParkingArea position={[-198, 0, 65]} width={104} depth={30} rows={2} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-155, -0.13, -6]}>
        <planeGeometry args={[9, 145]} /><meshStandardMaterial color="#525b58" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-190, -0.11, -82]}>
        <planeGeometry args={[72, 5]} /><meshStandardMaterial color="#d2c9b5" roughness={1} />
      </mesh>
      {/* Conference arrival court */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-112, -0.12, -28]}>
        <planeGeometry args={[58, 7]} /><meshStandardMaterial color="#d2c9b5" roughness={1} />
      </mesh>
      {/* Office-park arrival marker: stone sign and controlled gate, placed schematically. */}
      <group position={[-180,0,88]}>
        <mesh position={[-9,2.1,0]} castShadow><boxGeometry args={[15,4.2,1.1]}/><meshStandardMaterial color="#b9a17d" roughness={.95}/></mesh>
        <Html position={[-9,2.2,.62]} center distanceFactor={75} style={{pointerEvents:'none'}}><div className="office-park-sign">MLIMANI CITY<br/>OFFICE PARK</div></Html>
        {[-1,1].map(side=><mesh key={side} position={[side*12,1.5,0]}><boxGeometry args={[.22,3,.22]}/><meshStandardMaterial color="#9da6a0" metalness={.65} roughness={.35}/></mesh>)}
        <mesh position={[6,2.7,0]}><boxGeometry args={[.12,5.4,.12]}/><meshStandardMaterial color="#9da6a0" metalness={.65}/></mesh>
        <mesh position={[6,0,0]}><boxGeometry args={[.12,.12,.12]}/><meshStandardMaterial color="#9da6a0" metalness={.65}/></mesh>
      </group>
      <MallComplex selected={selected === 'mall'} onSelect={() => setSelected('mall')} />
      <ConferenceCentre selected={selected === 'conference'} onSelect={() => setSelected('conference')} />
      {officePositions.map((position, i) => (
        <OfficeBlock key={i} position={position} index={i} selected={selected === `office-${i + 1}`} onSelect={() => setSelected(`office-${i + 1}`)} />
      ))}
      {/* A few parked vehicles establish scale in the arrival and office courts. */}
      <ParkedCar position={[-91,.05,54]} color="#e5e4dc" rotation={Math.PI/2}/>
      <ParkedCar position={[-82,.05,54]} color="#8c9a9a" rotation={Math.PI/2}/>
      <ParkedCar position={[-73,.05,54]} color="#303d43" rotation={Math.PI/2}/>
      <ParkedCar position={[101,.05,57]} color="#e0e0d8" rotation={Math.PI/2}/>
      <ParkedCar position={[110,.05,57]} color="#a7b4ae" rotation={Math.PI/2}/>
      <ParkedCar position={[119,.05,57]} color="#313b3c" rotation={Math.PI/2}/>
      <ParkedCar position={[-116,.05,65]} color="#e3e0d5" rotation={Math.PI/2}/>
      {Array.from({length:6}).map((_,i)=><ParkedCar key={'conference-car-'+i} position={[-136+i*12,.05,76]} color={['#e7e5dd','#899797','#313d42','#c8b99f'][i%4]} rotation={0}/>)}
      {/* Paved pedestrian forecourt between the mall frontage and the public road. */}
      <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.075,47]}>
        <planeGeometry args={[152,18]}/><meshStandardMaterial color="#c9c0ae" roughness={.95}/>
      </mesh>
      {Array.from({length:19}).map((_,i)=><mesh key={'forecourt-joint-'+i} rotation={[-Math.PI/2,0,0]} position={[-72+i*8,-.06,47]}>
        <planeGeometry args={[.12,17]}/><meshBasicMaterial color="#a9a18f"/>
      </mesh>)}
      {/* Planted islands soften the large parking apron. */}
      {[-42,-14,14,42].map((x,i)=><group key={'mall-island-'+i} position={[x,0,67]}>
        <mesh position={[0,.22,0]}><boxGeometry args={[10,.44,3.2]}/><meshStandardMaterial color="#9c927e" roughness={.95}/></mesh>
        <mesh position={[0,1.25,0]}><sphereGeometry args={[1.35,10,8]}/><meshStandardMaterial color="#557451" roughness={1}/></mesh>
      </group>)}
      {/* A more lived-in parking field with varied vehicle colours. */}
      {Array.from({length:10}).map((_,i)=><ParkedCar key={'mall-car-a-'+i} position={[-43+i*9.5,.05,58]} color={['#e5e3da','#8d9999','#303b40','#b7aa91','#d9d9d2'][i%5]} rotation={0}/>)}
      {Array.from({length:10}).map((_,i)=><ParkedCar key={'mall-car-b-'+i} position={[-43+i*9.5,.05,77]} color={['#aeb8b3','#f0eee6','#414c50','#c6b9a3','#7c8988'][i%5]} rotation={Math.PI}/>)}
      {Array.from({length:8}).map((_,i)=><ParkedCar key={'office-car-'+i} position={[-242+i*12,.05,62]} color={['#e7e5dd','#899797','#313d42','#c8b99f'][i%4]} rotation={0}/>)}
      {/* Warm, human-scale lighting along the public walk and office arrival. */}
      {[-62,-31,0,31,62].map((x,i)=><SiteLamp key={'mall-lamp-'+i} position={[x,0,51]}/>)}
      {[-225,-190,-155].map((x,i)=><SiteLamp key={'office-lamp-'+i} position={[x,0,78]}/>)}
      {/* Green edges make the shared grounds read as a connected campus. */}
      {Array.from({length:18}).map((_,i)=><mesh key={'hedge-'+i} position={[-245+i*14,1,105]}>
        <boxGeometry args={[8,2,1.8]}/><meshStandardMaterial color="#496447" roughness={1}/>
      </mesh>)}
      {/* Office-park landscaped forecourt: low planting beds and pedestrian links. */}
      {Array.from({length:6}).map((_,i)=><group key={'office-planter'+i} position={[-238+i*15,0,39]}><mesh position={[0,.35,0]}><boxGeometry args={[7,.7,2.4]}/><meshStandardMaterial color="#9a927e"/></mesh><mesh position={[0,1.05,0]}><sphereGeometry args={[1.25,8,6]}/><meshStandardMaterial color="#647d58"/></mesh></group>)}
      {/* Surrounding low-rise neighbourhood fabric. These are contextual placeholders,
          not claims about the surveyed footprint or exact neighbouring buildings. */}
      <ContextBuilding position={[-205,0,-151]} width={34} depth={24} height={6} roof="#8b7764" wall="#b4a990"/>
      <ContextBuilding position={[-150,0,-158]} width={27} depth={21} height={5} roof="#5d7180" wall="#b8b2a3"/>
      <ContextBuilding position={[-88,0,-151]} width={38} depth={25} height={7} roof="#9b806b" wall="#c1b69e"/>
      <ContextBuilding position={[-18,0,-160]} width={29} depth={22} height={5.5} roof="#657b83" wall="#b8b09d"/>
      <ContextBuilding position={[48,0,-153]} width={34} depth={24} height={6} roof="#8c725f" wall="#b7ad98"/>
      <ContextBuilding position={[112,0,-150]} width={31} depth={26} height={7} roof="#6e7771" wall="#c0b8a6"/>
      <ContextBuilding position={[184,0,-111]} width={30} depth={25} height={6} roof="#927a66" wall="#bcb29e"/>
      {Array.from({length:16}).map((_,i)=><Tree key={'neighbour-tree-'+i} position={[-230+i*29,0,-128+(i%3)*8]} palm={i%5===0}/>)}
      {/* Landscaped islands and palm-lined pedestrian edges */}
      {trees.map(([x, z], i) => <Tree key={i} position={[x, 0, z]} palm={i % 4 === 0} />)}
      {Array.from({ length: 14 }).map((_, i) => <Tree key={`front-palm-${i}`} position={[-29 + i * 4.5, 0, 27]} palm />)}
    </group>
  );
}

const mallUnits = [
{id:'unit-nmb',name:'NMB Bank',x:-116,z:-20,w:18,d:27,color:'#d9782f',kind:'bank'},
{id:'unit-crdb',name:'CRDB Bank',x:-95,z:-20,w:22,d:27,color:'#e8e4d8',kind:'bank'},
{id:'unit-max',name:'Max',x:-70,z:-20,w:16,d:27,color:'#249fd0'},
{id:'unit-shop5',name:'Shop 5',x:-51,z:-20,w:19,d:27,color:'#e9e4d8'},
{id:'unit-store',name:'Store',x:-29,z:-28,w:17,d:15,color:'#9c7449'},
{id:'unit-woolworths',name:'Woolworths',x:-29,z:-9,w:17,d:20,color:'#b7b4b0'},
{id:'unit-shoppers',name:'Shoppers Supermarket',x:9,z:-23,w:54,d:32,color:'#5dbb70'},
{id:'unit-mrdiscount',name:'Mr Discount',x:67,z:-23,w:53,d:32,color:'#ed1717'},
{id:'unit-mrprice',name:'Mr Price',x:98,z:-23,w:12,d:30,color:'#df2424'},
{id:'unit-defacto',name:'DeFacto',x:125,z:-23,w:25,d:30,color:'#eee9df'},
{id:'unit-lcwaikiki',name:'LC Waikiki',x:154,z:0,w:18,d:58,color:'#f3f1e9'},
{id:'unit-splash',name:'Splash',x:126,z:23,w:25,d:22,color:'#d4b0d6'},
{id:'unit-shop29',name:'Shop 29',x:125,z:-40,w:25,d:12,color:'#f1eee5'},
{id:'unit-bankcourt',name:'Banking Court',x:-104,z:20,w:39,d:18,color:'#e6e1d4'},
{id:'unit-kcb',name:'KCB',x:-116,z:38,w:18,d:13,color:'#75b52b'},
{id:'unit-dtb',name:'DTB',x:-95,z:38,w:18,d:13,color:'#d51f3d'},
{id:'unit-shopfloor-west',name:'Retail units · West',x:-53,z:27,w:42,d:22,color:'#d8d3c5'},
{id:'unit-shopfloor-centre',name:'Retail units · Central',x:0,z:27,w:52,d:22,color:'#d8d3c5'},
{id:'unit-shopfloor-east',name:'Retail units · East',x:72,z:27,w:35,d:22,color:'#d8d3c5'}
];

function MallInterior({selected,setSelected}) {
  return <group>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.22,5]} receiveShadow><planeGeometry args={[355,112]}/><meshStandardMaterial color="#d8d5cb" roughness={.86}/></mesh>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.12,0]}><planeGeometry args={[320,18]}/><meshStandardMaterial color="#e7e4db" roughness={.78}/></mesh>
    {Array.from({length:32}).map((_,i)=><mesh key={'tile-'+i} rotation={[-Math.PI/2,0,0]} position={[-155+i*10,-.09,0]}><planeGeometry args={[.12,17]}/><meshBasicMaterial color="#b8b4a8"/></mesh>)}
    {mallUnits.map(unit=>{
      const active=selected===unit.id;
      const front=unit.z<0?1:-1;
      return <group key={unit.id} position={[unit.x,0,unit.z]}>
        <mesh position={[0,2.2,0]} castShadow receiveShadow onClick={()=>setSelected(unit.id)}><boxGeometry args={[unit.w,4.4,unit.d]}/><meshStandardMaterial color={active?'#d6b77f':unit.color} roughness={.78}/></mesh>
        <mesh position={[0,4.45,0]}><boxGeometry args={[unit.w+.5,.22,unit.d+.5]}/><meshStandardMaterial color="#f2efe7"/></mesh>
        <mesh position={[0,2.05,front*(unit.d/2+.09)]}><boxGeometry args={[Math.max(3,unit.w-1),3.5,.12]}/><meshStandardMaterial color="#35535a" metalness={.3} roughness={.25}/></mesh>
        {Array.from({length:Math.max(2,Math.floor(unit.w/4))}).map((_,j)=><mesh key={j} position={[-unit.w/2+2+j*4,2.05,front*(unit.d/2+.17)]}><boxGeometry args={[.07,3.5,.06]}/><meshStandardMaterial color="#b7ae9a"/></mesh>)}
        {active && <Html position={[0,5.7,0]} center distanceFactor={75} style={{pointerEvents:'none'}}><div className="mall-unit-label active">{unit.name}</div></Html>}
      </group>;
    })}
    {[-13,13].map((z,side)=><group key={side}>{Array.from({length:18}).map((_,i)=><group key={i} position={[-144+i*17,0,z]}><mesh position={[0,2.7,0]}><cylinderGeometry args={[.32,.38,5.4,12]}/><meshStandardMaterial color="#b8b3a7"/></mesh><mesh position={[0,5.45,0]}><cylinderGeometry args={[.55,.55,.2,12]}/><meshStandardMaterial color="#9d9b91"/></mesh></group>)}</group>)}
    {Array.from({length:11}).map((_,i)=><group key={'ceiling-'+i} position={[-145+i*29,8.3,0]}><mesh><boxGeometry args={[20,.35,18]}/><meshStandardMaterial color="#f5f3ec" roughness={.45}/></mesh><mesh position={[0,-.17,0]}><boxGeometry args={[16,.06,14]}/><meshBasicMaterial color="#d9e3df"/></mesh><mesh position={[0,-.2,0]}><boxGeometry args={[14,.03,12]}/><meshBasicMaterial color="#fffdf4"/></mesh></group>)}
    {[-7,7].map(z=>Array.from({length:16}).map((_,i)=><mesh key={'light'+z+i} position={[-140+i*18,7.9,z]}><boxGeometry args={[5,.08,.28]}/><meshBasicMaterial color="#fff6d8"/></mesh>))}
    {[-10,10].map(z=>Array.from({length:13}).map((_,i)=><group key={'planter'+z+i} position={[-132+i*22,0,z]}><mesh position={[0,.45,0]}><boxGeometry args={[2.3,.9,2.3]}/><meshStandardMaterial color="#716c5e"/></mesh><mesh position={[0,1.65,0]}><sphereGeometry args={[1.2,9,7]}/><meshStandardMaterial color="#617c5b"/></mesh></group>))}
    <mesh position={[0,8.9,0]}><boxGeometry args={[320,.22,42]}/><meshStandardMaterial color="#f2f0e8"/></mesh>
    <Html position={[0,10,-48]} center distanceFactor={110} style={{pointerEvents:'none'}}><div className="interior-title">MLIMANI CITY MALL · INTERIOR RECONSTRUCTION</div></Html>
    <Html position={[0,5,0]} center distanceFactor={95} style={{pointerEvents:'none'}}><div className="interior-wayfinding">MAIN MALL CONCOURSE</div></Html>
  </group>;
}


function WalkControls({enabled}) {
  const {camera}=useThree();
  const keys=useRef({});
  const yaw=useRef(0);
  useEffect(()=>{
    if(!enabled)return;
    const down=e=>{if(['w','a','s','d','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)){keys.current[e.key.toLowerCase()]=true;e.preventDefault();}};
    const up=e=>{keys.current[e.key.toLowerCase()]=false;};
    window.addEventListener('keydown',down);
    window.addEventListener('keyup',up);
    return ()=>{window.removeEventListener('keydown',down);window.removeEventListener('keyup',up);};
  },[enabled]);
  useEffect(()=>{if(enabled){camera.position.set(-150,1.68,0);yaw.current=-Math.PI/2;camera.rotation.set(0,yaw.current,0);}},[enabled,camera]);
  useFrame((_,delta)=>{
    if(!enabled)return;
    const k=keys.current;
    const turn=(k.arrowleft?-1:0)+(k.arrowright?1:0);
    yaw.current-=turn*delta*1.45;
    camera.rotation.set(0,yaw.current,0);
    const forward=(k.w||k.arrowup?1:0)-(k.s||k.arrowdown?1:0);
    const side=(k.d?1:0)-(k.a?1:0);
    if(!forward&&!side)return;
    const speed=delta*13;
    const fx=-Math.sin(yaw.current),fz=-Math.cos(yaw.current);
    const rx=Math.cos(yaw.current),rz=-Math.sin(yaw.current);
    camera.position.x=Math.max(-165,Math.min(165,camera.position.x+(fx*forward+rx*side)*speed));
    camera.position.z=Math.max(-48,Math.min(48,camera.position.z+(fz*forward+rz*side)*speed));
    camera.position.y=1.68;
  });
  return null;
}


function ArrivalSequence({ trigger, step, controlsRef, onComplete }) {
  const { camera } = useThree();
  const flight = useRef(null);
  useEffect(() => {
    if (!trigger || !controlsRef.current) return;
    const stops = [
      { position: [180, 205, 275], target: [-82, 4, 4] },
      { position: [82, 62, 128], target: [0, 6, 34] },
      { position: [-26, 68, 30], target: [-104, 5, 28] },
      { position: [-92, 78, 128], target: [-198, 4, -7] }
    ];
    const stop = stops[step] || stops[0];
    flight.current = {
      elapsed: 0, duration: 5.2,
      fromPosition: camera.position.clone(),
      toPosition: new Vector3(...stop.position),
      fromTarget: controlsRef.current.target.clone(),
      toTarget: new Vector3(...stop.target)
    };
  }, [trigger, step, camera, controlsRef]);
  useFrame((_, delta) => {
    const f = flight.current;
    const controls = controlsRef.current;
    if (!f || !controls) return;
    f.elapsed = Math.min(f.elapsed + delta, f.duration);
    const p = f.elapsed / f.duration;
    const eased = p * p * (3 - 2 * p);
    camera.position.lerpVectors(f.fromPosition, f.toPosition, eased);
    controls.target.lerpVectors(f.fromTarget, f.toTarget, eased);
    controls.update();
    if (p >= 1) { flight.current = null; onComplete(); }
  });
  return null;
}

function Experience({ selected, setSelected, viewMode, walkMode, arrivalTrigger, arrivalStep, arrivalPlaying, tourActive, onArrivalComplete }) {
  const controls = useRef(null);
  const firstSiteView = useRef(true);
  const { camera } = useThree();
  useEffect(() => {
    if (!controls.current) return;
    if (firstSiteView.current && viewMode === 'site' && !arrivalPlaying && !tourActive) {
      firstSiteView.current = false;
      controls.current.target.set(-82, 4, 4);
      camera.position.set(180, 205, 275);
      controls.current.update();
      return;
    }
    if (arrivalPlaying || tourActive || (walkMode && viewMode === 'mall')) return;
    if (viewMode === 'mall') {
      const unit = mallUnits.find(item => item.id === selected);
      const target = unit ? [unit.x, 0, unit.z] : [0, 0, 0];
      controls.current.target.set(target[0], 0, target[2]);
      camera.position.set(target[0] + 26, 62, target[2] + 48);
    } else {
      const place = destinations.find(item => item.id === selected);
      const target = place ? place.position : [0,0,0];
      controls.current.target.set(target[0], 4, target[2]);
      camera.position.set(target[0] + 112, 92, target[2] + 132);
    }
    controls.current.update();
  }, [selected, camera, viewMode, walkMode, arrivalPlaying, tourActive]);
  return (
    <>
      <color attach="background" args={['#c5d0ca']} />
      <fog attach="fog" args={['#c5d0ca', 280, 720]} />
      <Sky sunPosition={[70, 80, 25]} turbidity={7} rayleigh={1.3} />
      <ambientLight intensity={1.1} />
      <directionalLight position={[80, 110, 55]} intensity={2.0} castShadow shadow-mapSize={[1024, 1024]} shadow-camera-left={-240} shadow-camera-right={240} shadow-camera-top={220} shadow-camera-bottom={-220} />
      {viewMode === 'mall' ? <MallInterior selected={selected} setSelected={setSelected}/> : <Site selected={selected} setSelected={setSelected} />}
      <WalkControls enabled={walkMode && viewMode === 'mall'} />
      <ArrivalSequence trigger={arrivalTrigger} step={arrivalStep} controlsRef={controls} onComplete={onArrivalComplete} />
      <OrbitControls ref={controls} enabled={!arrivalPlaying && (!walkMode || viewMode !== 'mall')} makeDefault enableDamping dampingFactor={0.12} enablePan={false} rotateSpeed={0.38} zoomSpeed={0.78} minDistance={42} maxDistance={520} maxPolarAngle={1.2} minPolarAngle={0.48} target={[-82, 4, 4]} />
    </>
  );
}

export default function App() {
  const [selected, setSelected] = useState(null);
  const [viewMode, setViewMode] = useState('site');
  const [walkMode, setWalkMode] = useState(false);
  const [query, setQuery] = useState('');
  const [showDirectory, setShowDirectory] = useState(true);
  const [intro, setIntro] = useState(true);
  const [arrivalTrigger, setArrivalTrigger] = useState(0);
  const [arrivalPlaying, setArrivalPlaying] = useState(false);
  const [tourActive, setTourActive] = useState(false);
  const [tourStep, setTourStep] = useState(0);
  const [activeTab, setActiveTab] = useState('all');
  const selectedPlace = (() => { const found = destinations.find(d => d.id === selected) || mallUnits.find(d => d.id === selected); return found?.id.startsWith('unit-') ? {...found, zone:'Mall interior prototype', detail:'This destination is represented as a wayfinding placeholder in the interior reconstruction. Its exact unit position and dimensions have not been verified against a dimensioned architectural plan.', facts:['Unit identity may be supported by dated owner or property references','Position, dimensions and adjacency are schematic placeholders','Current occupancy and exact unit number have not been independently confirmed']} : found; })();
  const directoryItems = viewMode === 'mall' ? mallUnits.filter(d => d.id !== 'unit-gardens') : destinations;
  const filtered = directoryItems.filter(d => (activeTab === 'all' || (activeTab === 'office' ? (d.type === 'Offices' || d.zone === 'Office Park tenant record') : activeTab === 'mall' ? (d.id === 'mall' || d.zone === 'Mall tenant record' || d.id.startsWith('unit-')) : d.id === 'conference')) && d.name.toLowerCase().includes(query.toLowerCase()));
  const focus = (id) => { setSelected(id); if(id.startsWith('unit-')) {setViewMode('mall');setWalkMode(false);setActiveTab('all');} setShowDirectory(false); };
  return (
    <main className="app-shell">
      <div className="scene-stage" aria-hidden="true">
        <Canvas shadows dpr={[1, 1.15]} gl={{ antialias: true, powerPreference: "high-performance", alpha: false }} fallback={<div className="boot-fallback"><section><small>MLIMANI CITY · 3D VIEW</small><h1>3D graphics are unavailable in this browser.</h1><p>Try opening the experience in Safari or Chrome with WebGL enabled.</p></section></div>} camera={{ position: [320, 285, 360], fov: 44 }}>
          <Experience selected={selected} setSelected={setSelected} viewMode={viewMode} walkMode={walkMode} arrivalTrigger={arrivalTrigger} arrivalStep={tourStep} arrivalPlaying={arrivalPlaying} tourActive={tourActive} onArrivalComplete={() => setArrivalPlaying(false)} />
        </Canvas>
      </div>

      <header className="topbar">
        <a className="brand" href="#" onClick={(e) => e.preventDefault()}>
          <span className="brand-mark"><span /></span>
          <span><strong>MLIMANI CITY</strong><small>DAR ES SALAAM · TANZANIA</small></span>
        </a>
        <div className="top-center"><span className="live-dot" /> INTERACTIVE RECONSTRUCTION <i> / </i> EARLY ACCESS</div>
        <div className="top-controls"><button className="mode-btn arrival-btn" onClick={() => {setViewMode('site');setWalkMode(false);setSelected('mall');setShowDirectory(false);setTourActive(true);setTourStep(0);setArrivalPlaying(true);setArrivalTrigger(v => v + 1);}}>GUIDED TOUR</button><button className={viewMode === 'site' ? 'mode-btn active' : 'mode-btn'} onClick={() => {setViewMode('site');setWalkMode(false);setSelected('mall');setActiveTab('all');setQuery('')}}>SITE</button><button className={viewMode === 'mall' ? 'mode-btn active' : 'mode-btn'} onClick={() => {setViewMode('mall');setWalkMode(false);setSelected('unit-shoppers');setActiveTab('all');setQuery('')}}>MALL INTERIOR</button><button className="top-action" onClick={() => setShowDirectory(v => !v)}><Layers3 size={15} /> DIRECTORY</button></div>
      </header>

      <div className="view-tag"><span>{viewMode === 'site' ? '01' : '02'}</span> {viewMode === 'site' ? 'SITE OVERVIEW' : 'MALL INTERIOR'} <b>·</b> 3D</div>
      {tourActive && <section className="tour-panel">
        <div className="eyebrow">GUIDED SITE TOUR · {String(tourStep + 1).padStart(2,'0')} / 04</div>
        <h2>{['The whole complex','The retail mall','Conference & events','The office park'][tourStep]}</h2>
        <p>{['Start with the relationship between the mall, office park, conference centre and shared grounds.','A closer look at the main shopping building and its public-facing entrance.','The separate conference facility, presented as a distinct destination within the complex.','Six double-storey office buildings form the office park.'][tourStep]}</p>
        <div className="tour-actions">
          <button disabled={tourStep===0 || arrivalPlaying} onClick={()=>{setTourStep(v=>v-1);setArrivalPlaying(true);setArrivalTrigger(v=>v+1);}}>BACK</button>
          <button onClick={()=>{if(tourStep===3){setSelected('office-1');setTourActive(false);setArrivalPlaying(false);}else{setTourStep(v=>v+1);setArrivalPlaying(true);setArrivalTrigger(v=>v+1);}}}>{tourStep===3?'FINISH TOUR':'NEXT STOP'} <span>→</span></button>
          <button className="tour-exit" onClick={()=>{setTourActive(false);setArrivalPlaying(false);}}>EXIT</button>
        </div>
      </section>}
      {viewMode === 'mall' && <button className={walkMode?'walk-toggle active':'walk-toggle'} onClick={()=>setWalkMode(v=>!v)}>{walkMode?'EXIT WALK':'WALK THROUGH'} <span>{walkMode?'WASD · ←→ TURN':'ENTER THE MALL'}</span></button>}
      {viewMode === 'mall' && walkMode && <div className="walk-pad">
        <button onPointerDown={()=>window.dispatchEvent(new KeyboardEvent('keydown',{key:'w'}))} onPointerUp={()=>window.dispatchEvent(new KeyboardEvent('keyup',{key:'w'}))} onPointerLeave={()=>window.dispatchEvent(new KeyboardEvent('keyup',{key:'w'}))}>↑</button>
        <div><button onPointerDown={()=>window.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowLeft'}))} onPointerUp={()=>window.dispatchEvent(new KeyboardEvent('keyup',{key:'ArrowLeft'}))} onPointerLeave={()=>window.dispatchEvent(new KeyboardEvent('keyup',{key:'ArrowLeft'}))}>←</button><button onPointerDown={()=>window.dispatchEvent(new KeyboardEvent('keydown',{key:'s'}))} onPointerUp={()=>window.dispatchEvent(new KeyboardEvent('keyup',{key:'s'}))} onPointerLeave={()=>window.dispatchEvent(new KeyboardEvent('keyup',{key:'s'}))}>↓</button><button onPointerDown={()=>window.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight'}))} onPointerUp={()=>window.dispatchEvent(new KeyboardEvent('keyup',{key:'ArrowRight'}))} onPointerLeave={()=>window.dispatchEvent(new KeyboardEvent('keyup',{key:'ArrowRight'}))}>→</button></div>
      </div>}

      <aside className={`directory-panel ${showDirectory ? 'visible' : 'hidden'}`}>
        <div className="panel-head">
          <div><div className="eyebrow">EXPLORE THE COMPLEX</div><h1>Find your<br/><em>destination.</em></h1></div>
          <button className="icon-btn" aria-label="Close directory" onClick={() => setShowDirectory(false)}><X size={17}/></button>
        </div>
        <div className="searchbox"><Search size={16}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search places..." /><span>⌘ K</span></div>
        <div className="filter-row">
          {(viewMode === 'mall' ? ['all','mall'] : ['all','office','mall','conference']).map((t) => <button key={t} className={activeTab === t ? 'filter active' : 'filter'} onClick={() => setActiveTab(t)}>{t === 'all' ? 'All' : t === 'office' ? 'Offices' : t === 'mall' ? 'Mall' : 'Events'}</button>)}
        </div>
        <div className="results-label">{filtered.length} DESTINATIONS <span>SELECT TO LOCATE</span></div>
        <div className="place-list">
          {filtered.map((d) => <button className={selected === d.id ? 'place-row selected' : 'place-row'} key={d.id} onClick={() => focus(d.id)}>
            <span className="place-icon">{d.type === 'Offices' ? <Building2 size={17}/> : d.id === 'conference' ? <Ticket size={17}/> : d.id.startsWith('unit-') ? <MapPin size={17}/> : <Utensils size={17}/>}</span>
            <span className="place-copy"><strong>{d.name}</strong><small>{d.zone} · {d.type}</small></span><ChevronRight size={16}/>
          </button>)}
        </div>
        <div className="panel-foot"><span className="foot-dot"/> PUBLIC-SOURCE RECONSTRUCTION · GEOMETRY INDICATIVE</div>
      </aside>

      {selectedPlace && !showDirectory && (
        <section className="place-card">
          <button className="card-close" onClick={() => setSelected(null)}><X size={15}/></button>
          <div className="eyebrow">{selectedPlace.zone}</div>
          <h2>{selectedPlace.name}</h2>
          <p>{selectedPlace.detail}</p>
          {selectedPlace.facts && <ul className="fact-list">{selectedPlace.facts.map(fact => <li key={fact}>{fact}</li>)}</ul>}
          <span className="card-note">POSITION · INDICATIVE, NOT SURVEYED</span>
          {selectedPlace.id === 'mall' && <a className="source-link" href="https://www.mlimanicity.co.tz/mall_floorplan" target="_blank" rel="noreferrer">OPEN OFFICIAL MALL FLOOR PLAN ↗</a>}
          {selectedPlace.id.startsWith('office-') && <a className="source-link" href="https://www.mlimanicity.co.tz/work" target="_blank" rel="noreferrer">OFFICIAL OFFICE PARK INFORMATION ↗</a>}
          {selectedPlace.id === 'conference' && <a className="source-link" href="https://www.mlimanicity.co.tz/conference_floorplan" target="_blank" rel="noreferrer">OPEN OFFICIAL CONFERENCE FLOOR PLAN ↗</a>}
          {selectedPlace.id.startsWith('tenant-') && <a className="source-link" href="https://apis.bse.co.bw/storage/disclosures/07/2023/3971.pdf" target="_blank" rel="noreferrer">VIEW TURNSTAR 2023 ANNUAL REPORT ↗</a>}
        </section>
      )}

      <div className="bottom-left"><span className="north">N</span><Compass size={14}/> {walkMode && viewMode === 'mall' ? 'WASD / ↑↓ MOVE · ←→ TURN' : 'DRAG TO ORBIT · SCROLL TO ZOOM'}</div>
      <div className="bottom-right">
        <button onClick={() => {setViewMode('site');setWalkMode(false);setSelected('mall');setShowDirectory(true);}}><LocateFixed size={15}/> RESET VIEW</button>
        <span className="coords">6°46' S&nbsp;&nbsp; 39°12' E</span>
      </div>

      {intro && <div className="intro-screen">
        <div className="intro-grid"/>
        <div className="intro-content">
          <div className="eyebrow"><span className="live-dot"/> A NEW PERSPECTIVE ON DAR ES SALAAM</div>
          <div className="intro-title">A place.<br/><em>In another dimension.</em></div>
          <p>Explore a 3D reconstruction of Mlimani City, informed by public property information, published plans and photographic references. Geometry remains indicative wherever measured drawings are unavailable.</p>
          <button className="enter-btn" onClick={() => setIntro(false)}>ENTER THE EXPERIENCE <ChevronRight size={17}/></button>
          <div className="intro-meta"><span>MLIMANI CITY</span><span>06°46′ S / 39°12′ E</span><span>PUBLIC-SOURCE RECONSTRUCTION</span></div>
        </div>
        <div className="intro-bottom"><span>ARCHITECTURE · COMMERCE · COMMUNITY</span><span>SCROLL TO EXPLORE <span className="scroll-line"/></span></div>
      </div>}

      <div className="prototype-stamp"><Info size={12}/> {viewMode === 'site' ? 'EXTERIOR RECONSTRUCTION · INDICATIVE GEOMETRY' : 'INTERIOR RECONSTRUCTION · FLOOR PLAN INFORMED'}</div>
    </main>
  );
}
