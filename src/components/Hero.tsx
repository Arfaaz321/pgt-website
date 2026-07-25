"use client";
import React from 'react';
import { motion } from 'framer-motion';
import InteractiveGlobe from './InteractiveGlobe';

export default function Hero() {
  return (
    <section className="section" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden', paddingTop: '120px' }}>

      <div className="container" style={{ display: 'flex', alignItems: 'center', gap: '40px', flexWrap: 'nowrap' }}>
        
        <motion.div 
          style={{ flex: '1 1 600px' }}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 style={{ fontSize: '72px', marginBottom: '24px', letterSpacing: '-1px', color: '#0f172a' }}>
            Transforming Visions into <br />
            <span className="text-gradient">Accurate Data</span>
          </h1>
          <p style={{ fontSize: '20px', color: 'var(--text-secondary)', marginBottom: '40px', maxWidth: '85%' }}>
            Capitalize on precision with the premier provider of Geographic Information Systems (GIS), Land Surveying, and Architecture Solutions across the Middle East.
          </p>
          <div style={{ display: 'flex', gap: '16px' }}>
            <a href="/services" className="btn-primary">Explore Services</a>
            <a href="/projects" className="btn-outline">View Portfolio</a>
          </div>
        </motion.div>

        <motion.div 
          style={{ flex: '1 1 400px', position: 'relative', height: '600px', display: 'flex', justifyContent: 'flex-end', alignItems: 'center', zIndex: 1 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <InteractiveGlobe />
        </motion.div>

      </div>
    </section>
  );
}
