"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    client: "Head of Infrastructure Projects",
    company: "Sharjah Municipality",
    review: "PGT provided unparalleled precision in mapping our utility network. Their expertise in GIS and remote sensing dramatically improved our operational efficiency across the city.",
    rating: 5
  },
  {
    client: "Operations Director",
    company: "Warrior Group",
    review: "The BIM-GIS integration delivered by PGT was a game changer for our site planning. A highly professional team with deep technical knowledge and quick turnaround times.",
    rating: 5
  },
  {
    client: "Lead Technology Partner",
    company: "Digital Blue Form (DBF)",
    review: "Collaborating with PGT on AI-driven spatial data has been incredible. Their commitment to data accuracy and modern geospatial analytics perfectly aligns with our high standards.",
    rating: 5
  },
  {
    client: "Project Engineer",
    company: "NAEL & BIN HARMAL",
    review: "From 3D modeling to LOD 500 execution, PGT's attention to detail ensured our heavy civil engineering project stayed on track and completely avoided costly underground utility clashes.",
    rating: 5
  },
  {
    client: "Senior City Planner",
    company: "Abu Dhabi Municipality",
    review: "Their geodetic surveying activities set a new benchmark for our public works sector. Highly reliable and incredibly precise data delivery.",
    rating: 5
  },
  {
    client: "Infrastructure Coordinator",
    company: "Capital Surveys",
    review: "PGT’s advanced topographical modeling transformed how we approach complex landscape mapping. Truly an industry leader in geospatial intelligence.",
    rating: 5
  }
];

export default function ClientReviews() {
  return (
    <section className="section" style={{ background: 'rgba(248, 250, 252, 0.5)', overflow: 'hidden' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            style={{ fontSize: '42px', marginBottom: '16px' }}
          >
            What Our <span className="text-gradient">Clients Say</span>
          </motion.h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '18px', maxWidth: '700px', margin: '0 auto' }}>
            Trusted by the region's largest infrastructure and energy companies.
          </p>
        </div>
      </div>
      
      {/* Horizontal Scrolling Container */}
      <div style={{ width: '100%', overflowX: 'auto', padding: '0 20px 40px 20px', scrollSnapType: 'x mandatory' }}>
        <div style={{ display: 'inline-flex', gap: '32px', padding: '0 20px' }}>
          {reviews.map((rev, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-panel"
              style={{ 
                padding: '32px', 
                position: 'relative', 
                width: '350px', 
                flexShrink: 0, 
                scrollSnapAlign: 'center',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              <Quote size={40} color="var(--primary-accent)" style={{ opacity: 0.2, position: 'absolute', top: '24px', right: '24px' }} />
              <div style={{ display: 'flex', gap: '4px', marginBottom: '16px' }}>
                {[...Array(rev.rating)].map((_, i) => <Star key={i} size={18} fill="#f59e0b" color="#f59e0b" />)}
              </div>
              <p style={{ color: 'var(--text-primary)', fontSize: '15px', lineHeight: '1.6', marginBottom: '24px', fontStyle: 'italic', flex: 1 }}>
                "{rev.review}"
              </p>

              <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '16px', marginTop: 'auto' }}>
                <strong style={{ display: 'block', fontSize: '16px', color: 'var(--primary-accent)' }}>{rev.client}</strong>
                <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{rev.company}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
