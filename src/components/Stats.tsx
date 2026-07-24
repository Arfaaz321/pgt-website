"use client";
import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { value: "10+", label: "Years Experience" },
  { value: "500+", label: "Projects Completed" },
  { value: "3000+", label: "Trusted Clients" },
  { value: "100%", label: "Data Accuracy" }
];

export default function Stats() {
  return (
    <section className="section" style={{ background: 'linear-gradient(90deg, rgba(16,185,129,0.05) 0%, rgba(13,148,136,0.05) 100%)', borderTop: '1px solid var(--glass-border)', borderBottom: '1px solid var(--glass-border)' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px', textAlign: 'center' }}>
          
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <h3 className="text-gradient" style={{ fontSize: '56px', marginBottom: '8px' }}>{stat.value}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '18px', fontWeight: 500, letterSpacing: '1px', textTransform: 'uppercase' }}>{stat.label}</p>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}
