"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Map, Globe, Building2, Laptop, Satellite, Crosshair, Plane, BrainCircuit, Settings, Play } from 'lucide-react';
import Link from 'next/link';
import servicesData from '../data/services.json';

const iconMap: Record<string, React.ElementType> = {
  "Map": Map,
  "Globe": Globe,
  "Building2": Building2,
  "Laptop": Laptop,
  "Satellite": Satellite,
  "Crosshair": Crosshair,
  "Plane": Plane,
  "BrainCircuit": BrainCircuit,
  "Settings": Settings
};

export default function ServicesGrid({ limit, compact = false }: { limit?: number, compact?: boolean }) {
  const displayedServices = limit ? servicesData.slice(0, limit) : servicesData;

  return (
    <section id="services" className="section" style={{ background: compact ? 'rgba(248, 250, 252, 0.5)' : 'transparent' }}>
      <div className="container">
        {compact && (
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <h2 style={{ fontSize: '48px', marginBottom: '16px' }}>Our <span className="text-gradient">Services</span></h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '18px', maxWidth: '600px', margin: '0 auto' }}>
              Comprehensive geospatial solutions tailored for governmental and enterprise infrastructure projects.
            </p>
          </div>
        )}

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: compact ? 'repeat(auto-fit, minmax(200px, 1fr))' : 'repeat(auto-fit, minmax(380px, 1fr))', 
          gap: compact ? '24px' : '40px' 
        }}>
          {displayedServices.map((svc, idx) => {
            const IconComponent = iconMap[svc.icon] || Globe;
            
            if (compact) {
              return (
                <Link href={`/services/${svc.id}`} key={idx} style={{ textDecoration: 'none' }}>
                  <motion.div 
                    className="glass-panel" 
                    style={{ padding: '24px', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', height: '100%' }}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    whileHover={{ y: -5, boxShadow: "0 15px 30px -10px rgba(16,185,129,0.2)", borderColor: "var(--primary-accent)" }}
                  >
                    <IconComponent size={36} color="var(--primary-accent)" style={{ marginBottom: '16px' }} />
                    <h3 style={{ fontSize: '18px', margin: '0 0 12px 0' }}>{svc.title}</h3>
                    {svc.description && (
                      <p style={{ 
                        color: 'var(--text-secondary)', fontSize: '14px', lineHeight: '1.5',
                        display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden', textOverflow: 'ellipsis'
                      }}>
                        {svc.description}
                      </p>
                    )}
                  </motion.div>
                </Link>
              );
            }

            return (
              <Link href={`/services/${svc.id}`} key={idx} style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column' }}>
                <motion.div 
                  className="glass-panel" 
                  style={{ padding: '32px', display: 'flex', flexDirection: 'column', overflow: 'hidden', height: '100%' }}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={{ y: -5, boxShadow: "0 20px 40px -10px rgba(16,185,129,0.15)" }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '24px' }}>
                    <div style={{ 
                      background: 'linear-gradient(135deg, rgba(16,185,129,0.1), rgba(13,148,136,0.1))',
                      width: '64px', height: '64px', borderRadius: '16px',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      border: '1px solid rgba(16,185,129,0.2)', flexShrink: 0
                    }}>
                      <IconComponent size={32} color="var(--primary-accent)" />
                    </div>
                    <h3 style={{ fontSize: '24px', margin: 0 }}>{svc.title}</h3>
                  </div>
                  
                  {svc.description && (
                    <p style={{ 
                      color: 'var(--text-secondary)', fontSize: '15px', lineHeight: '1.6', marginBottom: '24px',
                      display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden', textOverflow: 'ellipsis'
                    }}>
                      {svc.description}
                    </p>
                  )}

                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: 'var(--text-secondary)', fontSize: '15px', flex: 1 }}>
                    {svc.features.map((feature, fIdx) => (
                      <li key={fIdx} style={{ marginBottom: '12px', display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                        <span style={{ color: 'var(--primary-accent)', marginTop: '2px' }}>•</span> 
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <div style={{ marginTop: '24px', color: 'var(--primary-accent)', fontWeight: 600, fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    View Full Details <span style={{ fontSize: '18px' }}>→</span>
                  </div>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
