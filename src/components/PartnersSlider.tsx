"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';

const partners = [
  { name: "Sharjah Municipality", logo: "/Client logos/shjmun-logo-website-removebg-preview.png" },
  { name: "Abu Dhabi Municipality", logo: "/Client logos/Abu_Dhabi_City_Municipality-removebg-preview.png" },
  { name: "Al Dhafrah Municipality", logo: "/Client logos/Al_Dhafrah_Region_Municipality_logo-removebg-preview.png" },
  { name: "Dubai Municipality", logo: "/Client logos/Screenshot_2026-07-17_111824-removebg-preview.png" },
  { name: "Warrior Group", logo: "/Client logos/Screenshot_2026-07-17_111906-removebg-preview.png" },
  { name: "Digital Blue Form", logo: "/Client logos/Screenshot_2026-07-17_112010-removebg-preview.png" },
  { name: "NAEL & BIN HARMAL", logo: "/Client logos/Screenshot_2026-07-17_112018-removebg-preview.png" },
  { name: "Client 8", logo: "/Client logos/Screenshot_2026-07-17_112024-removebg-preview.png" },
  { name: "Client 9", logo: "/Client logos/Screenshot_2026-07-17_112031-removebg-preview.png" }
];

export default function PartnersSlider() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section className="section" style={{ background: '#fff', padding: '60px 0', overflow: 'hidden' }}>
      <div className="container" style={{ textAlign: 'center', marginBottom: '48px' }}>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase' }}>
          Trusted By Industry Leaders
        </p>
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .marquee-track {
          display: inline-flex;
          gap: 80px;
          padding-left: 80px;
          align-items: center;
          animation: marquee 60s linear infinite;
        }
        .marquee-container:hover .marquee-track {
          animation-play-state: paused;
        }
      `}} />
      <div className="marquee-container" style={{ position: 'relative', width: '100%', overflow: 'hidden', whiteSpace: 'nowrap' }}>
        <div className="marquee-track">
          {/* Double the array to ensure smooth infinite scrolling */}
          {[...partners, ...partners].map((partner, idx) => (
            <motion.div 
              key={idx} 
              style={{ 
                display: 'flex', alignItems: 'center', justifyContent: 'center', 
                height: '100px', minWidth: '150px', cursor: 'pointer', position: 'relative'
              }}
              whileHover={{ scale: 1.15 }}
            >
              <img 
                src={partner.logo} 
                alt={partner.name} 
                style={{ 
                  maxHeight: '100%', maxWidth: '200px', objectFit: 'contain',
                  filter: 'drop-shadow(0px 4px 6px rgba(0,0,0,0.05))'
                }} 
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
