import React from 'react';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import servicesData from '@/data/services.json';
import { Map, Globe, Building2, Laptop, Satellite, Crosshair, Plane, BrainCircuit, Settings, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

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

export async function generateStaticParams() {
  return servicesData.map((service) => ({
    id: service.id,
  }));
}

export default function ServiceDetail({ params }: { params: { id: string } }) {
  const service = servicesData.find(s => s.id === params.id);

  if (!service) {
    notFound();
  }

  const IconComponent = iconMap[service.icon] || Globe;

  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      
      <section style={{ paddingTop: '160px', paddingBottom: '60px', background: 'var(--bg-color)', flex: 1 }}>
        <div className="container">
          <Link href="/services" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', textDecoration: 'none', marginBottom: '32px', fontWeight: 500 }}>
            <ArrowLeft size={20} /> Back to Services
          </Link>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '64px', alignItems: 'flex-start' }}>
            
            {/* Left Column: Title and Details */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '32px' }}>
                <div style={{ 
                  background: 'linear-gradient(135deg, rgba(16,185,129,0.1), rgba(13,148,136,0.1))',
                  width: '80px', height: '80px', borderRadius: '20px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  border: '1px solid rgba(16,185,129,0.2)', flexShrink: 0
                }}>
                  <IconComponent size={40} color="var(--primary-accent)" />
                </div>
                <h1 style={{ fontSize: '42px', lineHeight: 1.2 }}>{service.title}</h1>
              </div>

              <div className="glass-panel" style={{ padding: '32px', marginBottom: '32px' }}>
                <h3 style={{ fontSize: '24px', marginBottom: '16px', color: 'var(--primary-accent)' }}>Service Overview</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '16px', lineHeight: '1.8' }}>
                  {service.description}
                </p>
              </div>

              <div className="glass-panel" style={{ padding: '32px' }}>
                <h3 style={{ fontSize: '24px', marginBottom: '24px' }}>Key Capabilities & Scope</h3>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: 'var(--text-secondary)', fontSize: '16px' }}>
                  {service.features.map((feature, idx) => (
                    <li key={idx} style={{ marginBottom: '16px', display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                      <div style={{ background: 'rgba(16,185,129,0.1)', borderRadius: '50%', width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '2px' }}>
                        <span style={{ color: 'var(--primary-accent)', fontSize: '14px', fontWeight: 'bold' }}>✓</span>
                      </div>
                      <span style={{ lineHeight: '1.5' }}>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column: Imagery and CTA */}
            <div>
              <div style={{ width: '100%', height: '400px', borderRadius: '24px', overflow: 'hidden', position: 'relative', marginBottom: '32px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}>
                <img 
                  src={`https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800&h=600&sig=${service.id}`} 
                  alt={service.title} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                />
              </div>

              <div className="glass-panel" style={{ padding: '40px', textAlign: 'center', background: 'linear-gradient(135deg, rgba(16,185,129,0.05), rgba(13,148,136,0.1))' }}>
                <h3 style={{ fontSize: '28px', marginBottom: '16px' }}>Ready to start your project?</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '16px', marginBottom: '32px', lineHeight: '1.6' }}>
                  Contact our expert team today to discuss how our {service.title} solutions can drive precision and efficiency for your enterprise.
                </p>
                <Link href="/contact" className="btn-primary" style={{ display: 'inline-block', textDecoration: 'none' }}>
                  Contact Us for a Consultation
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  );
}
