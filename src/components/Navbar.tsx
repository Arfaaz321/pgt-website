"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import GoogleTranslate from './GoogleTranslate';

const languages = [
  { name: "English", code: "en" },
  { name: "العربية", code: "ar" },
  { name: "简体中文", code: "zh-CN" },
  { name: "Nederlands", code: "nl" },
  { name: "Français", code: "fr" },
  { name: "Deutsch", code: "de" },
  { name: "Ελληνικά", code: "el" }
];

export default function Navbar() {
  const [showLang, setShowLang] = useState(false);
  const [currentLang, setCurrentLang] = useState("English");

  const handleLangChange = (langName: string, langCode: string) => {
    setCurrentLang(langName);
    setShowLang(false);
    
    // Trigger Google Translate hidden select
    const selectElement = document.querySelector('.goog-te-combo') as HTMLSelectElement;
    if (selectElement) {
      selectElement.value = langCode;
      selectElement.dispatchEvent(new Event('change'));
    }
  };

  return (
    <>
      <GoogleTranslate />
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="glass-nav" 
        style={{ position: 'fixed', width: '100%', top: 0, zIndex: 1000, padding: '16px 0' }}
      >
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '16px', textDecoration: 'none' }}>
            <img src="/logo backgroud removed.png" alt="Professional Geo Tech Logo" style={{ height: '72px', width: 'auto' }} />
            <span style={{ fontSize: '20px', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.5px' }}>
              Professional Geo Tech Services FZC LLC
            </span>
          </Link>
          <div style={{ display: 'flex', gap: '32px', alignItems: 'center', fontWeight: 500 }}>
            <Link href="/">Home</Link>
            <Link href="/services">Services</Link>
            <Link href="/about">About</Link>
            <Link href="/projects">Portfolio</Link>
            
            {/* Language Dropdown */}
            <div style={{ position: 'relative' }} onMouseEnter={() => setShowLang(true)} onMouseLeave={() => setShowLang(false)}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', opacity: 0.8, padding: '8px 0' }}>
                <span role="img" aria-label="globe">🌐</span> {currentLang}
              </div>
              <AnimatePresence>
                {showLang && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    style={{ 
                      position: 'absolute', top: '100%', right: 0, background: 'var(--card-bg)', 
                      border: '1px solid var(--glass-border)', borderRadius: '8px', padding: '8px 0',
                      boxShadow: '0 10px 25px rgba(0,0,0,0.1)', minWidth: '120px'
                    }}
                  >
                    {languages.map(lang => (
                      <div 
                        key={lang.code} 
                        onClick={() => handleLangChange(lang.name, lang.code)}
                        style={{ 
                          padding: '8px 16px', cursor: 'pointer', fontSize: '14px', 
                          color: lang.name === currentLang ? 'var(--primary-accent)' : 'var(--text-primary)',
                          background: lang.name === currentLang ? 'rgba(16,185,129,0.1)' : 'transparent'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(16,185,129,0.05)'}
                        onMouseLeave={(e) => e.currentTarget.style.background = lang.name === currentLang ? 'rgba(16,185,129,0.1)' : 'transparent'}
                      >
                        {lang.name}
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          <Link href="/contact"><button className="btn-primary">Contact Us</button></Link>
        </div>
      </div>
    </motion.nav>
    </>
  );
}

