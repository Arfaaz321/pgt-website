"use client";
import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function About() {
  return (
    <section id="about" className="section" style={{ position: 'relative' }}>
      <div className="container" style={{ display: 'flex', gap: '64px', alignItems: 'center', flexWrap: 'wrap' }}>
        
        <motion.div 
          style={{ flex: '1 1 400px', position: 'relative' }}
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="glass-panel" style={{ height: '500px', width: '100%', overflow: 'hidden', position: 'relative', borderRadius: '16px' }}>
            <Image 
              src="/surveying_drone_me.png" 
              alt="Aerial Surveying Drone over Middle East" 
              fill
              style={{ objectFit: 'cover' }}
            />
          </div>
        </motion.div>

        <motion.div 
          style={{ flex: '1 1 500px' }}
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 style={{ fontSize: '48px', marginBottom: '24px' }}>
            Empowering Communities with <span className="text-gradient">Accurate Data</span>
          </h2>
          <p style={{ fontSize: '18px', color: 'var(--text-secondary)', marginBottom: '24px', lineHeight: '1.8' }}>
            At Professional Geo Tech Services FZC LLC, our mission is to provide exceptional land surveying and GIS services with accuracy and innovation, ensuring the highest standards of quality and integrity.
          </p>
          <p style={{ fontSize: '18px', color: 'var(--text-secondary)', marginBottom: '40px', lineHeight: '1.8' }}>
            We leverage advanced geospatial and location intelligence technologies to deliver reliable data and insights, empowering our clients across the Kingdom of Saudi Arabia and the United Arab Emirates.
          </p>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
            <div>
              <h4 style={{ color: 'var(--text-primary)', fontSize: '20px', marginBottom: '8px' }}>Integrity</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Highest standards of honesty and ethics in all our actions.</p>
            </div>
            <div>
              <h4 style={{ color: 'var(--text-primary)', fontSize: '20px', marginBottom: '8px' }}>Innovation</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Cutting-edge technologies to solve complex challenges.</p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
