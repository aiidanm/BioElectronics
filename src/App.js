import React from 'react';
import { BrainCircuit, Menu, X } from 'lucide-react';
import './App.css';

// Main App Component
export default function App() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);


  // --- Reusable Components ---

  const NavLinks = () => (
    <>
      <a href="#home">Home</a>
      <a href="#about">About</a>
      <a href="#news">News</a>
      <a href="#contact">Contact</a>
    </>
  );

  // --- Section Components ---

  const Header = () => (
    <header className="header">
      <div className="container header-container">
        <div className="logo">
          <BrainCircuit />
          <span className="logo-text">In-Situ</span>
        </div>
        <nav className="nav-links">
          <NavLinks />
        </nav>
        <div className="menu-button">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {isMenuOpen && (
        <div className="mobile-menu">
          <nav>
            <NavLinks />
          </nav>
        </div>
      )}
    </header>
  );

  const HeroSection = () => (
    <section id="home" className="hero-section">
        <div className="decorative-circle" style={{width: '24rem', height: '24rem', top: '-5rem', right: '-5rem'}}></div>
        <div className="decorative-circle" style={{width: '20rem', height: '20rem', bottom: '-5rem', left: '-5rem', opacity: 0.2}}></div>
        <div className="container hero-grid">
            <div className="hero-text">
                <h1 className="hero-headline">
                    Treating Cancer from Within
                </h1>
                <button className="hero-button">
                    EXPLORE
                </button>
            </div>
            <div className="hero-image-container">
                 <img 
                    src="https://placehold.co/500x350/E0E7FF/4A5568?text=Medical+Device+\nGRACE" 
                    alt="GRACE medical device and interface" 
                    className="hero-image"
                />
            </div>
        </div>
    </section>
  );
  
  const PurposeSection = () => (
    <section className="purpose-section">
        <div className="container purpose-container">
            <p className="purpose-subtitle">Our Purpose</p>
            <h2 className="purpose-heading">
                We create implantable devices to enhance brain tumour treatment and help more patients achieve long-term survival.
            </h2>
        </div>
    </section>
  );

  const GracePlatformSection = () => (
    <section id="about" className="grace-section">
        <div className="container grace-grid">
            <div className="grace-text">
                <p className="grace-subtitle">Introducing GRACE</p>
                <h2 className="grace-heading">A New Platform for Cancer Treatment</h2>
                <p className="grace-description">
                    GRACE is an implantable device platform for treating solid tumours, starting with brain cancers. Placed at the time of surgery, it delivers therapy directly to the treatment area. Our initial focus is glioblastoma, the most common primary brain tumour in adults.
                </p>
            </div>
            <div className="grace-image-container">
                 <img 
                    src="https://placehold.co/400x450/F3F4F6/4A5568?text=Anatomical+View" 
                    alt="Illustration of device placement in the brain" 
                    className="grace-image"
                />
            </div>
        </div>
    </section>
  );

  const WhyItMattersSection = () => {
    const stats = [
        { value: "300,000", label: "Diagnoses of Brain & CNS cancers globally each year" },
        { value: "250,000", label: "Deaths from Brain & CNS cancers globally each year" },
        { value: "12%", label: "5-yr Survival for Brain Cancer" },
    ];

    return (
        <section id="news">
            <div className="matters-top">
              <div className="container">
                <p className="matters-subtitle">Why It Matters</p>
                <h2 className="matters-heading">Brain Cancer Treatment Hasn't Kept Pace</h2>
                <p className="matters-description">
                    Glioblastoma is among the most aggressive cancers. Current options are limited, survival rates are low, and new treatments are urgently needed. We are building technology to change that.
                </p>
              </div>
            </div>
            <div className="matters-stats">
                <div className="container stats-grid">
                    {stats.map((stat, index) => (
                        <div key={index}>
                            <p className="stat-value">{stat.value}</p>
                            <p className="stat-label">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
  };
  
  const ContactFooter = () => (
      <footer id="contact" className="footer">
          <div className="container">
              <h2 className="footer-heading">Contact Us</h2>
              <p className="footer-text">Ready to learn more? Get in touch with our team.</p>
              <button className="footer-button">
                  Get In Touch
              </button>
              <div className="footer-bottom">
                  <p className="footer-copyright">&copy; {new Date().getFullYear()} In-Situ Medical. All rights reserved.</p>
              </div>
          </div>
      </footer>
  );
  
  const FloatingActionButton = () => (
    <button className="fab">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
    </button>
  );


  // --- Render App ---

  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <PurposeSection />
        <GracePlatformSection />
        <WhyItMattersSection />
      </main>
      <ContactFooter />
      <FloatingActionButton />
    </>
  );
}

