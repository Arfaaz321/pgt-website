import React from 'react';
import * as motion from 'framer-motion/client';

export default function Footer() {
  return (
    <motion.footer 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      style={{ borderTop: '1px solid var(--glass-border)', padding: '64px 0 32px 0', background: 'var(--bg-color)' }}
    >
      <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '48px', marginBottom: '48px' }}>
        <div>
          <img src="/logo%20backgroud%20removed.png" alt="Professional Geo Tech Logo" style={{ height: '80px', width: 'auto', marginBottom: '16px' }} />
          <p style={{ color: 'var(--text-secondary)' }}>
            Empowering communities with accurate data and insights through advanced geospatial technology.
          </p>
        </div>
        <div>
          <h3 style={{ fontSize: '18px', marginBottom: '16px' }}>Contact Us</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '8px' }}>📞 +971 55 100 0801 | +971 55 910 3175</p>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>✉️ info@geotechprofessionals.com</p>
          
          <div style={{ display: 'flex', gap: '16px' }}>
            <a href="https://www.linkedin.com/company/professionalgeotechservices/posts/?feedView=all" target="_blank" rel="noreferrer" style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(16,185,129,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary-accent)' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
            <a href="https://www.linkedin.com/company/professionalgeotechservices/posts/?feedView=all" target="_blank" rel="noreferrer" style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(16,185,129,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary-accent)' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l11.73 16h5L9 4H4z"></path><path d="M4 20l6.76-9.24"></path><path d="M20 4l-6.76 9.24"></path></svg>
            </a>
          </div>
        </div>
        <div>
          <h3 style={{ fontSize: '18px', marginBottom: '16px' }}>Location</h3>
          <p style={{ color: 'var(--text-secondary)' }}>
            Business Centre, Sharjah Publishing City Free Zone<br />
            Sharjah, United Arab Emirates
          </p>
        </div>
      </div>
      <div className="container" style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: '14px', borderTop: '1px solid var(--glass-border)', paddingTop: '32px' }}>
        <p>&copy; {new Date().getFullYear()} Professional Geo Tech Services FZC LLC. All rights reserved.</p>
      </div>
    </motion.footer>
  );
}
