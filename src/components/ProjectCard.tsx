"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Map, Zap, Plane, Code, Building, CheckCircle2, PlayCircle } from 'lucide-react';

const getCategoryIcon = (category: string) => {
  if (category.includes('GIS')) return <Map size={24} color="var(--primary-accent)" />;
  if (category.includes('Utility') || category.includes('Network')) return <Zap size={24} color="var(--primary-accent)" />;
  if (category.includes('Drone') || category.includes('Remote Sensing')) return <Plane size={24} color="var(--primary-accent)" />;
  if (category.includes('Development') || category.includes('Software')) return <Code size={24} color="var(--primary-accent)" />;
  if (category.includes('BIM')) return <Building size={24} color="var(--primary-accent)" />;
  return <CheckCircle2 size={24} color="var(--primary-accent)" />;
};

export default function ProjectCard({ project, idx }: { project: any, idx: number }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);

  return (
    <>
      <div 
        style={{ perspective: '1000px', cursor: 'pointer', height: '400px' }}
        onMouseEnter={() => setIsFlipped(true)}
        onMouseLeave={() => setIsFlipped(false)}
        onClick={() => !isZoomed && setIsFlipped(!isFlipped)}
      >
        <motion.div
          initial={false}
          animate={{ rotateY: isFlipped && !isZoomed ? 180 : 0 }}
          transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
          style={{ width: '100%', height: '100%', position: 'relative', transformStyle: 'preserve-3d' }}
        >
          {/* Front of Card */}
          <motion.div 
            className="glass-panel"
            style={{ 
              position: 'absolute', width: '100%', height: '100%', backfaceVisibility: 'hidden',
              padding: '24px', display: 'flex', flexDirection: 'column', overflow: 'hidden' 
            }}
          >
            <div style={{ position: 'absolute', top: '-20px', right: '-20px', opacity: 0.05, transform: 'scale(3)', zIndex: 0 }}>
               {getCategoryIcon(project.category)}
            </div>
            
            {/* Clickable Image */}
            <div 
              onClick={(e) => {
                e.stopPropagation();
                setIsZoomed(true);
              }}
              style={{ 
                width: '100%', height: '180px', borderRadius: '12px', marginBottom: '16px',
                background: `url(/${(idx % 6) + 1}.png) center/cover, var(--bg-color)`,
                border: '1px solid var(--glass-border)', zIndex: 1, position: 'relative'
              }} 
            >
              <div style={{ position: 'absolute', bottom: '8px', right: '8px', background: 'rgba(0,0,0,0.5)', color: '#fff', padding: '4px 8px', borderRadius: '4px', fontSize: '10px' }}>
                🔍 Click to zoom
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', zIndex: 1 }}>
              <div style={{ background: 'rgba(16,185,129,0.1)', padding: '12px', borderRadius: '12px' }}>
                {getCategoryIcon(project.category)}
              </div>
              <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--primary-accent)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                {project.category}
              </span>
            </div>
            <h3 style={{ fontSize: '18px', marginBottom: '12px', lineHeight: '1.4', flex: 1, zIndex: 1 }}>{project.title}</h3>
            
            <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '16px', marginTop: 'auto', zIndex: 1 }}>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '4px' }}>
                <strong style={{ color: 'var(--text-primary)' }}>Client:</strong> {project.client}
              </p>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
                <strong style={{ color: 'var(--text-primary)' }}>Location:</strong> {project.location}
              </p>
            </div>
          </motion.div>

          {/* Back of Card */}
          <motion.div 
            className="glass-panel"
            style={{ 
              position: 'absolute', width: '100%', height: '100%', backfaceVisibility: 'hidden',
              padding: '24px', display: 'flex', flexDirection: 'column', transform: 'rotateY(180deg)',
              background: 'linear-gradient(135deg, rgba(255,255,255,0.9), rgba(248,250,252,0.95))'
            }}
          >
            <h3 style={{ fontSize: '20px', marginBottom: '16px', color: 'var(--primary-accent)' }}>Project Execution Details</h3>
            <div style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: '1.6', flex: 1, overflowY: 'auto' }}>
              <p style={{ marginBottom: '12px' }}>
                <strong style={{ color: 'var(--text-primary)' }}>Scope of Work:</strong> For this project alongside <strong>{project.client}</strong>, our teams deployed state-of-the-art {project.category} solutions.
              </p>
              <p style={{ marginBottom: '12px' }}>
                <strong style={{ color: 'var(--text-primary)' }}>Technical Implementation:</strong> Utilizing millimeter-accurate geospatial data collection, we navigated complex terrain and strict regulatory requirements in {project.location}. The core deliverables included precise structural mapping, advanced data synthesis, and seamless integration with the client's existing engineering workflows.
              </p>
              <p>
                <strong style={{ color: 'var(--text-primary)' }}>Outcome:</strong> The execution phase was completed significantly ahead of schedule, drastically minimizing on-site clash risks and ensuring a highly resilient infrastructural foundation.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Zoom Modal */}
      {isZoomed && (
        <div 
          onClick={() => setIsZoomed(false)}
          style={{
            position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
            background: 'rgba(0,0,0,0.8)', zIndex: 99999, display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}
        >
          <img 
            src={`/${(idx % 6) + 1}.png`} 
            alt={project.title} 
            style={{ maxWidth: '90%', maxHeight: '90%', borderRadius: '16px', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)' }} 
          />
        </div>
      )}
    </>
  );
}
