"use client";
import React from 'react';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServicesGrid from "@/components/ServicesGrid";
import { motion } from 'framer-motion';

export default function ServicesPage() {
  return (
    <main>
      <Navbar />
      <div style={{ paddingTop: '120px', textAlign: 'center', background: 'var(--card-bg)', paddingBottom: '60px', borderBottom: '1px solid var(--glass-border)' }}>
        <motion.h1 
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          style={{ fontSize: '48px', marginBottom: '16px' }}
        >
          Our <span className="text-gradient">Services & Solutions</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
          style={{ color: 'var(--text-secondary)', fontSize: '18px', maxWidth: '700px', margin: '0 auto' }}
        >
          We provide exceptional land surveying, mapping, GIS applications, and construction-related services with accuracy and innovation.
        </motion.p>
      </div>
      
      <div style={{ padding: '60px 0' }}>
        <ServicesGrid />
      </div>

      <Footer />
    </main>
  );
}
