import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Stats from "@/components/Stats";
import ServicesGrid from "@/components/ServicesGrid";
import ProjectVideos from "@/components/ProjectVideos";
import ClientReviews from "@/components/ClientReviews";
import PartnersSlider from "@/components/PartnersSlider";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Stats />
      
      {/* CEO Message Section replaces old Drone block */}
      <section className="section" style={{ background: '#0f172a', color: '#fff' }}>
        <div className="container">
          <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'rgba(16, 185, 129, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
              <span style={{ fontSize: '32px' }}>👋</span>
            </div>
            <h2 style={{ fontSize: '36px', marginBottom: '16px' }}>Welcome to PGT</h2>
            <h3 style={{ fontSize: '20px', color: '#10b981', marginBottom: '32px', fontWeight: 500 }}>Message from Malik, CEO</h3>
            <p style={{ fontSize: '18px', lineHeight: 1.8, color: '#cbd5e1', marginBottom: '24px', textAlign: 'justify' }}>
              "With over 30 years of excellence in the industry, Professional Geo Tech Services FZC LLC (PGT) has established itself as a recognized leader in geospatial engineering, land surveying, and mapping solutions across the region. Our commitment to international quality standards and our highly skilled technical staff ensure that we consistently exceed client expectations."
            </p>
            <p style={{ fontSize: '18px', lineHeight: 1.8, color: '#cbd5e1', textAlign: 'justify' }}>
              "By leveraging state-of-the-art surveying instruments, advanced software, and cutting-edge technologies like UAV mapping and 3D Laser Scanning, we deliver unmatched precision for infrastructure, urban planning, and development projects. We look forward to partnering with you to bring your most ambitious visions to reality."
            </p>
          </div>
        </div>
      </section>

      <PartnersSlider />
      
      <ServicesGrid limit={9} compact={true} />
      
      <div style={{ textAlign: 'center', padding: '64px 0', background: 'rgba(248, 250, 252, 0.5)', borderTop: '1px solid rgba(0,0,0,0.05)' }}>
        <h2 style={{ fontSize: '36px', marginBottom: '24px' }}>Explore Our <span className="text-gradient">Portfolio</span></h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', maxWidth: '600px', margin: '0 auto 32px' }}>Discover how our geospatial solutions are transforming infrastructure across the Middle East.</p>
        <a href="/projects" className="btn-primary" style={{ textDecoration: 'none', display: 'inline-block' }}>View Full Portfolio</a>
      </div>
      
      <ProjectVideos />
      <ClientReviews />
      <Footer />
    </main>
  );
}
