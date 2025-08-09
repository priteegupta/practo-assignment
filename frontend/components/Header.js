import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercentage = (scrollPosition / pageHeight) * 100;
      
      // Change bckground when scrolled to 50% of page height
      setIsScrolled(scrollPercentage >= 10);
    };

    // Addingg scroll event listener
    window.addEventListener('scroll', handleScroll);
    
    // Cleanup function to remove event listener
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header className={`header ${isScrolled ? 'header-scrolled' : ''}`}>
      <Link href="/" className="logo">
        Practo
      </Link>
      
      <nav className="nav-links">
        <Link href="/doctors" className="nav-item">Find Doctors</Link>
        <Link href="/video-consult" className="nav-item">Video Consult</Link>
        <Link href="/surgeries" className="nav-item">Surgeries</Link>
        <Link href="/medicines" className="nav-item">Medicines</Link>
        <Link href="/lab-tests" className="nav-item">Lab Tests</Link>
      </nav>

      <div className="nav-actions">
        <select className="filter-dropdown">
          <option>For Corporates</option>
          <option>For Providers</option>
        </select>
        <Link href="/login" className="login-btn">Login</Link>
        <Link href="/signup" className="signup-btn">Sign-up</Link>
      </div>
    </header>
  );
}