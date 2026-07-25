"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';

const partners = [
  { name: "Abu Dhabi Municipality", logo: "/Client logos/Abu_Dhabi_City_Municipality-removebg-preview.png" },
  { name: "Al Dhafrah Municipality", logo: "/Client logos/Al_Dhafrah_Region_Municipality_logo-removebg-preview.png" },
  { name: "Capital Surveys", logo: "/Client logos/Capital Surevey logo.png" },
  { name: "City Surveys", logo: "/Client logos/City Surveys.png" },
  { name: "Urban Planning & Municipalities", logo: "/Client logos/Department of Urban Planning and Municiplaities.png" },
  { name: "Digital Blue Form", logo: "/Client logos/Digital_Blue_Form.png" },
  { name: "Red Oak Evergreen Cemetery", logo: "/Client logos/Red Oak Evergreen Cemetery.png" },
  { name: "Sharjah Municipality", logo: "/Client logos/Sharjah Municipality.png" },
  { name: "Taqa Water Solutions", logo: "/Client logos/Taqa_Water_Solutions_logo.png" },
  { name: "Tornado Group", logo: "/Client logos/Tornado Group.png" },
  { name: "Warrior Group", logo: "/Client logos/Warrior Groups.png" },
  { name: "Baynunah Laboratories", logo: "/Client logos/baynunah laboratories.png" },
  { name: "Dubai Municipality", logo: "/Client logos/dubai municipality logo.png" },
  { name: "Geo Aerospace", logo: "/Client logos/geoaerospace logo.png" },
  { name: "Professionals Arabia", logo: "/Client logos/professionals_arabia_logo.png" },
  { name: "Tristar Engineering", logo: "/Client logos/tristarengineering_logo.png" }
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
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', 
                height: '140px', minWidth: '150px', cursor: 'pointer', position: 'relative', gap: '12px'
              }}
              whileHover={{ scale: 1.1 }}
            >
              <img 
                src={partner.logo} 
                alt={partner.name} 
                style={{ 
                  maxHeight: '80px', maxWidth: '180px', objectFit: 'contain',
                  filter: 'drop-shadow(0px 4px 6px rgba(0,0,0,0.05))'
                }} 
              />
              <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-secondary)' }}>
                {partner.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
