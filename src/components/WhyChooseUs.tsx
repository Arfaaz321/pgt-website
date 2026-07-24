"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Target, Users, Award } from 'lucide-react';

const reasons = [
  {
    title: "Uncompromising Precision",
    description: "We utilize state-of-the-art surveying equipment and methodologies to guarantee millimeter-level accuracy in all our deliverables.",
    icon: <Target size={32} color="var(--primary-accent)" />
  },
  {
    title: "Certified Experts",
    description: "Our team consists of highly qualified engineers, GIS specialists, and licensed surveyors with extensive experience in the Middle East.",
    icon: <Award size={32} color="var(--primary-accent)" />
  },
  {
    title: "Commitment to Quality",
    description: "We adhere strictly to international quality standards, ensuring robust, reliable, and error-free spatial data solutions.",
    icon: <ShieldCheck size={32} color="var(--primary-accent)" />
  },
  {
    title: "Client-Centric Approach",
    description: "We work closely with stakeholders to tailor our services to the exact requirements of each unique infrastructure project.",
    icon: <Users size={32} color="var(--primary-accent)" />
  }
];

export default function WhyChooseUs() {
  return (
    <section className="section" style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            style={{ fontSize: '42px', marginBottom: '16px' }}
          >
            Why Choose <span className="text-gradient">Professional Geo Tech</span>
          </motion.h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '18px', maxWidth: '700px', margin: '0 auto' }}>
            We bring a wealth of expertise and a dedication to excellence that sets us apart as leaders in the geospatial industry.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '32px' }}>
          {reasons.map((reason, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', background: 'var(--card-bg)', padding: '32px', borderRadius: '16px', border: '1px solid var(--glass-border)' }}
            >
              <div style={{ background: 'rgba(16,185,129,0.1)', padding: '16px', borderRadius: '50%', marginBottom: '24px' }}>
                {reason.icon}
              </div>
              <h3 style={{ fontSize: '20px', marginBottom: '16px' }}>{reason.title}</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>{reason.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
