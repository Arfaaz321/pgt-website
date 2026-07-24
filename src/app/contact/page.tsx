"use client";
import React from 'react';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function ContactPage() {
  return (
    <main>
      <Navbar />
      <div style={{ paddingTop: '120px', textAlign: 'center', background: 'var(--card-bg)', paddingBottom: '60px', borderBottom: '1px solid var(--glass-border)' }}>
        <motion.h1 
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          style={{ fontSize: '48px', marginBottom: '16px' }}
        >
          Contact <span className="text-gradient">Our Team</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
          style={{ color: 'var(--text-secondary)', fontSize: '18px', maxWidth: '700px', margin: '0 auto' }}
        >
          Get in touch with Professional Geo Tech Services for inquiries, project discussions, and expert geospatial consulting.
        </motion.p>
      </div>
      
      <section className="section container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '64px' }}>
          
          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="glass-panel" style={{ padding: '48px' }}
          >
            <h2 style={{ fontSize: '28px', marginBottom: '32px' }}>Send us a <span className="text-gradient">Message</span></h2>
            <form onSubmit={(e) => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ color: 'var(--text-secondary)', fontSize: '14px', fontWeight: 600 }}>Full Name</label>
                <input type="text" placeholder="John Doe" style={{ padding: '16px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.8)', color: 'var(--text-primary)', outline: 'none' }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ color: 'var(--text-secondary)', fontSize: '14px', fontWeight: 600 }}>Email Address</label>
                <input type="email" placeholder="john@example.com" style={{ padding: '16px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.8)', color: 'var(--text-primary)', outline: 'none' }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ color: 'var(--text-secondary)', fontSize: '14px', fontWeight: 600 }}>Service Interest</label>
                <select style={{ padding: '16px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.8)', color: 'var(--text-primary)', outline: 'none', appearance: 'none' }}>
                  <option value="surveying">Land Surveying & Mapping</option>
                  <option value="gis">Geographic Information Systems</option>
                  <option value="bim">BIM Modelling & Architecture</option>
                  <option value="remote_sensing">Remote Sensing</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ color: 'var(--text-secondary)', fontSize: '14px', fontWeight: 600 }}>Message</label>
                <textarea rows={5} placeholder="How can we help you?" style={{ padding: '16px', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.8)', color: 'var(--text-primary)', outline: 'none', resize: 'vertical' }} />
              </div>
              <button className="btn-primary" style={{ marginTop: '16px', width: '100%', padding: '16px' }}>Submit Inquiry</button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}
          >
            <div className="glass-panel" style={{ padding: '32px', display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
              <div style={{ background: 'rgba(16,185,129,0.1)', padding: '16px', borderRadius: '12px' }}>
                <MapPin size={28} color="var(--primary-accent)" />
              </div>
              <div>
                <h3 style={{ fontSize: '20px', marginBottom: '8px' }}>Headquarters</h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                  Business Centre, Sharjah Publishing City Free Zone<br />
                  Sharjah, United Arab Emirates
                </p>
              </div>
            </div>

            <div className="glass-panel" style={{ padding: '32px', display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
              <div style={{ background: 'rgba(16,185,129,0.1)', padding: '16px', borderRadius: '12px' }}>
                <Phone size={28} color="var(--primary-accent)" />
              </div>
              <div>
                <h3 style={{ fontSize: '20px', marginBottom: '8px' }}>Call Us</h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '4px' }}>+971 55 100 0801</p>
                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>+971 55 910 3175</p>
              </div>
            </div>

            <div className="glass-panel" style={{ padding: '32px', display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
              <div style={{ background: 'rgba(16,185,129,0.1)', padding: '16px', borderRadius: '12px' }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--primary-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
              </div>
              <div>
                <h3 style={{ fontSize: '20px', marginBottom: '8px' }}>WhatsApp</h3>
                <a href="https://web.whatsapp.com/send?phone=+971559103175&text=Hello%21" target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)', lineHeight: '1.6', textDecoration: 'none', display: 'inline-block', padding: '8px 16px', background: 'rgba(16,185,129,0.1)', borderRadius: '8px', color: 'var(--primary-accent)', fontWeight: 500 }}>
                  Chat with us instantly
                </a>
              </div>
            </div>
            
            <div className="glass-panel" style={{ padding: '32px', display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
              <div style={{ background: 'rgba(16,185,129,0.1)', padding: '16px', borderRadius: '12px' }}>
                <Mail size={28} color="var(--primary-accent)" />
              </div>
              <div>
                <h3 style={{ fontSize: '20px', marginBottom: '8px' }}>Email Us</h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>info@geotechprofessionals.com</p>
              </div>
            </div>
          </motion.div>

        </div>
        
        {/* Google Map Embed */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-panel" 
          style={{ marginTop: '64px', padding: '16px', height: '400px', width: '100%' }}
        >
          <iframe 
            src="https://maps.google.com/maps?ll=25.319909,55.458599&z=17&t=h&hl=en&gl=SA&mapclient=embed&cid=13904535006687780725&output=embed" 
            width="100%" 
            height="100%" 
            style={{ border: 0, borderRadius: '8px' }} 
            allowFullScreen={false} 
            loading="lazy"
            title="PGT Headquarters Map"
          ></iframe>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}
