"use client";
import React from 'react';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from 'framer-motion';
import projectsData from "@/data/projects.json";
import ProjectCard from "@/components/ProjectCard";

export default function ProjectsPage() {
  return (
    <main>
      <Navbar />
      <div style={{ paddingTop: '120px', textAlign: 'center', background: 'var(--card-bg)', paddingBottom: '60px', borderBottom: '1px solid var(--glass-border)' }}>
        <motion.h1 
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          style={{ fontSize: '48px', marginBottom: '16px' }}
        >
          Our <span className="text-gradient">Projects Portfolio</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
          style={{ color: 'var(--text-secondary)', fontSize: '18px', maxWidth: '700px', margin: '0 auto' }}
        >
          Discover how we empower communities and enterprises with precision engineering, mapping, and GIS solutions globally. Click on any project to see detailed execution videos.
        </motion.p>
      </div>
      
      <section className="section container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
          {projectsData.map((project, idx) => (
            <ProjectCard key={project.id} project={project} idx={idx} />
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
