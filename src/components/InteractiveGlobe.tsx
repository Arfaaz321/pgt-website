"use client";
import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import projectsData from '@/data/projects.json';

const Globe = dynamic(() => import('react-globe.gl'), { ssr: false });

const landCoordinates = [
  { lat: 23.4241, lng: 53.8478 }, // UAE
  { lat: 25.2769, lng: 55.2962 }, // Dubai
  { lat: 24.4539, lng: 54.3773 }, // Abu Dhabi
  { lat: 21.4858, lng: 39.1925 }, // Jeddah
  { lat: 24.7136, lng: 46.6753 }, // Riyadh
  { lat: 30.0444, lng: 31.2357 }, // Cairo
  { lat: 51.5074, lng: -0.1278 }, // London
  { lat: 48.8566, lng: 2.3522 }, // Paris
  { lat: 40.7128, lng: -74.0060 }, // NYC
  { lat: 35.6895, lng: 139.6917 }, // Tokyo
  { lat: 1.3521, lng: 103.8198 }, // Singapore
  { lat: -33.8688, lng: 151.2093 } // Sydney
];

export default function InteractiveGlobe() {
  const globeEl = useRef<any>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (globeEl.current) {
      globeEl.current.controls().autoRotate = true;
      globeEl.current.controls().autoRotateSpeed = 1.0;
      globeEl.current.controls().enableDamping = true;
    }
  }, [isClient]);

  if (!isClient) return <div style={{ width: '100%', height: '100%', minHeight: '400px' }} />;

  const gData = projectsData.map((proj, idx) => {
    const coords = landCoordinates[idx % landCoordinates.length];
    return {
      lat: coords.lat,
      lng: coords.lng,
      size: 1.5,
      color: '#10b981',
      name: proj.title,
      client: proj.client
    };
  });

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', cursor: 'grab' }}>
      <Globe
        ref={globeEl}
        width={600}
        height={600}
        globeImageUrl="//unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
        bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
        backgroundColor="rgba(0,0,0,0)" // Transparent background
        atmosphereColor="#10b981"
        atmosphereAltitude={0.15}
        
        // Rays / Ripples
        ringsData={gData}
        ringColor={() => '#10b981'}
        ringMaxRadius={4}
        ringPropagationSpeed={2}
        ringRepeatPeriod={800}

        // Crystal HTML Markers
        htmlElementsData={gData}
        htmlElement={(d: any) => {
          const el = document.createElement('div');
          el.innerHTML = `
            <div style="
              width: 14px; height: 14px; 
              background: linear-gradient(135deg, #10b981, #0ea5e9); 
              transform: rotate(45deg); 
              box-shadow: 0 0 15px rgba(16, 185, 129, 0.8), inset 0 0 5px rgba(255,255,255,0.8);
              border: 1.5px solid rgba(255,255,255,0.9);
            "></div>
            <div style="position: absolute; top: -30px; left: 50%; transform: translateX(-50%); background: rgba(15, 23, 42, 0.9); color: white; padding: 4px 8px; border-radius: 4px; font-size: 10px; white-space: nowrap; opacity: 0; transition: opacity 0.2s;" class="globe-tooltip">
              ${d.name}
            </div>
          `;
          el.style.pointerEvents = 'auto';
          el.style.cursor = 'pointer';
          
          // Tooltip hover effect
          el.onmouseenter = () => {
            const tooltip = el.querySelector('.globe-tooltip') as HTMLElement;
            if (tooltip) tooltip.style.opacity = '1';
          };
          el.onmouseleave = () => {
            const tooltip = el.querySelector('.globe-tooltip') as HTMLElement;
            if (tooltip) tooltip.style.opacity = '0';
          };
          
          return el;
        }}
      />
    </div>
  );
}
