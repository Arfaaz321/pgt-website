import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AboutComponent from "@/components/About";
import Stats from "@/components/Stats";

export const metadata = {
  title: "About Us | Professional Geo Tech Services",
};

export default function AboutPage() {
  return (
    <main>
      <Navbar />
      <div style={{ paddingTop: '120px', textAlign: 'center', background: 'var(--card-bg)', paddingBottom: '60px', borderBottom: '1px solid var(--glass-border)' }}>
        <h1 style={{ fontSize: '48px', marginBottom: '16px' }}>About <span className="text-gradient">Professional Geo Tech</span></h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '18px', maxWidth: '700px', margin: '0 auto' }}>
          Pioneering the future of Geospatial Intelligence, Land Surveying, and Digital Transformation across the Middle East.
        </p>
      </div>
      
      <AboutComponent />
      <Stats />
      
      {/* Company History & About Malik */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '64px', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '36px', marginBottom: '24px' }}>Our <span className="text-gradient">History & Vision</span></h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '16px', lineHeight: '1.8', marginBottom: '24px' }}>
              Founded with a resolute vision to bridge the gap between traditional engineering and modern location intelligence, Professional Geo Tech Services (PGT) has rapidly grown into a premier geospatial consultancy. From our strategic headquarters in the UAE and operations extending across Saudi Arabia, we have continuously adapted to the evolving landscape of infrastructure development.
            </p>
            <p style={{ color: 'var(--text-secondary)', fontSize: '16px', lineHeight: '1.8', marginBottom: '24px' }}>
              Under the visionary leadership of our CEO, Malik, PGT has transitioned from a specialized surveying firm into a comprehensive provider of Digital Twins, BIM Integration, and AI-driven spatial analytics. Malik’s philosophy is simple: <em>"Data is only as valuable as the decisions it empowers."</em> This core tenet drives our commitment to delivering uncompromising precision to governmental bodies, energy sectors, and construction giants.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginTop: '32px' }}>
              <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'linear-gradient(135deg, #10b981, #0d9488)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '24px', fontWeight: 'bold' }}>M</div>
              <div>
                <h4 style={{ margin: 0, fontSize: '18px', color: 'var(--text-primary)' }}>Malik</h4>
                <span style={{ color: 'var(--primary-accent)', fontSize: '14px', fontWeight: 500 }}>Chief Executive Officer</span>
              </div>
            </div>
          </div>
          <div className="glass-panel" style={{ height: '400px', backgroundImage: 'url(/2.png)', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
        </div>
      </section>

      {/* GIS Machine Learning & AI Showcase */}
      <section className="section" style={{ background: '#0f172a', color: '#fff' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <span style={{ background: 'rgba(16,185,129,0.2)', color: '#10b981', padding: '6px 16px', borderRadius: '20px', fontSize: '14px', fontWeight: 600, letterSpacing: '1px' }}>INNOVATION HUB</span>
          <h2 style={{ fontSize: '42px', marginTop: '24px', marginBottom: '24px' }}>GIS Machine Learning & <span className="text-gradient">Artificial Intelligence</span></h2>
          <p style={{ color: '#94a3b8', fontSize: '18px', maxWidth: '800px', margin: '0 auto 64px', lineHeight: '1.6' }}>
            We are pushing the boundaries of spatial data analysis. By integrating cutting-edge machine learning algorithms with remote sensing data, we automate feature extraction, predict urban growth patterns, and deliver real-time disaster response intelligence.
          </p>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '32px' }}>
            {[
              { title: "Predictive Modeling", desc: "Forecasting environmental changes and urban expansion using deep neural networks." },
              { title: "Automated Classification", desc: "Rapid Land Use/Land Cover (LULC) mapping driven by AI image recognition." },
              { title: "Smart City Optimization", desc: "Real-time route optimization and infrastructure health monitoring." }
            ].map((ai, idx) => (
              <div key={idx} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '32px', borderRadius: '16px', textAlign: 'left' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(16,185,129,0.2)', marginBottom: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
                </div>
                <h3 style={{ fontSize: '20px', marginBottom: '12px' }}>{ai.title}</h3>
                <p style={{ color: '#94a3b8', fontSize: '15px', lineHeight: '1.6' }}>{ai.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Management & Employee Expertise */}
      <section className="section" style={{ background: 'rgba(248, 250, 252, 0.5)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '36px', marginBottom: '24px' }}>Management & <span className="text-gradient">Technical Expertise</span></h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '18px', maxWidth: '800px', margin: '0 auto 64px', lineHeight: '1.6' }}>
            Our strength lies in our people. PGT is home to a multidisciplinary team of licensed topographers, GIS architects, BIM engineers, and software developers who bring decades of combined experience to every project.
          </p>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
            <div className="glass-panel" style={{ padding: '32px', textAlign: 'left' }}>
              <h3 style={{ fontSize: '20px', marginBottom: '16px', color: 'var(--primary-accent)' }}>Engineering & Surveying</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: '1.6' }}>Our certified surveyors and civil engineers utilize state-of-the-art RTK GPS and 3D Laser Scanners to guarantee sub-millimeter precision for cadastral and as-built surveys.</p>
            </div>
            <div className="glass-panel" style={{ padding: '32px', textAlign: 'left' }}>
              <h3 style={{ fontSize: '20px', marginBottom: '16px', color: 'var(--primary-accent)' }}>Geospatial Analysis</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: '1.6' }}>Our GIS specialists are experts in ESRI ArcGIS, QGIS, and spatial database administration, ensuring your spatial data infrastructure is robust, scalable, and secure.</p>
            </div>
            <div className="glass-panel" style={{ padding: '32px', textAlign: 'left' }}>
              <h3 style={{ fontSize: '20px', marginBottom: '16px', color: 'var(--primary-accent)' }}>Software Development</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: '1.6' }}>Our in-house development team builds custom web applications, APIs, and business process automation tools to seamlessly integrate spatial data into your enterprise workflows.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
