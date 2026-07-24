"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { PlayCircle } from 'lucide-react';

export default function ProjectVideos() {
  return (
    <section className="section" style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            style={{ fontSize: '42px', marginBottom: '16px' }}
          >
            Featured <span className="text-gradient">Project Videos</span>
          </motion.h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '18px', maxWidth: '700px', margin: '0 auto' }}>
            Experience our advanced surveying capabilities and 3D modeling precision in action.
          </p>
        </div>

        <div style={{ 
          display: 'flex', gap: '24px', overflowX: 'auto', paddingBottom: '24px', 
          scrollSnapType: 'x mandatory', WebkitOverflowScrolling: 'touch',
          scrollbarWidth: 'none', msOverflowStyle: 'none'
        }} className="hide-scrollbar">
          
          {[
            { title: "Oil & Gas Pipeline Network", img: "/3.png" },
            { title: "Drone Mapping Analysis", img: "/5.png" },
            { title: "BIM Infrastructure Modeling", img: "/1.png" },
            { title: "Cadastral Surveying", img: "/2.png" }
          ].map((video, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="glass-panel"
              style={{ 
                minWidth: '280px', height: '180px', flexShrink: 0, 
                scrollSnapAlign: 'start', position: 'relative', 
                display: 'flex', alignItems: 'center', justifyContent: 'center', 
                cursor: 'pointer', overflow: 'hidden' 
              }}
              whileHover={{ y: -5, boxShadow: "0 15px 30px -10px rgba(16,185,129,0.3)" }}
            >
              <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0.2))', zIndex: 1 }}></div>
              <img src={video.img} alt={video.title} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
              <PlayCircle size={48} color="var(--primary-accent)" style={{ zIndex: 2, filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.5))', backgroundColor: 'rgba(255,255,255,0.9)', borderRadius: '50%' }} />
              <h3 style={{ position: 'absolute', bottom: '16px', left: '16px', right: '16px', color: '#fff', zIndex: 2, fontSize: '15px', margin: 0, lineHeight: 1.3 }}>{video.title}</h3>
            </motion.div>
          ))}
          
        </div>
      </div>
    </section>
  );
}
