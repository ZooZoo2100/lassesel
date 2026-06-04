"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import Button from './Button';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: 'Forside', path: '/' },
    { name: 'Ydelser', path: '/arbejde-salg' },
    { name: 'Udlejning', path: '/udlejning' },
    { name: 'Om os', path: '/om-os' },
  ];

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      {/* Red top accent stripe */}
      <div className={styles.topAccent} />

      <div className={`container ${styles.navContainer}`}>
        <Link href="/" className={styles.logo} aria-label="Gå til forsiden">
          <Image 
            src="/images/logo_Info.gif" 
            alt="Lasses EL ApS Logo" 
            width={160} 
            height={78} 
            priority
          />
        </Link>

        {/* Phone number inline - desktop */}
        <a href="tel:62222422" className={styles.phoneInline}>
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="18" height="18">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          62 22 24 22
        </a>

        {/* Desktop Nav */}
        <nav className={styles.desktopNav} aria-label="Primær navigation">
          <ul className={styles.navList}>
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link 
                  href={link.path} 
                  className={`${styles.navLink} ${pathname === link.path || (link.path !== '/' && pathname.startsWith(link.path)) ? styles.active : ''}`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
          <Button href="/kontakt" variant="primary">
            Kontakt os
          </Button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className={styles.mobileToggle} 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? 'Luk menu' : 'Åbn menu'}
          aria-expanded={isMenuOpen}
        >
          <span className={`${styles.hamburger} ${isMenuOpen ? styles.open : ''}`}></span>
        </button>
      </div>

      {/* Mobile Nav */}
      <div className={`${styles.mobileNav} ${isMenuOpen ? styles.mobileNavOpen : ''}`} aria-hidden={!isMenuOpen}>
        <nav>
          <ul className={styles.mobileNavList}>
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link 
                  href={link.path} 
                  className={`${styles.mobileNavLink} ${pathname === link.path ? styles.mobileActive : ''}`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
            <li className={styles.mobileCta}>
              <Link href="/kontakt" className={styles.mobileNavCta}>
                Kontakt os
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </li>
          </ul>
          <div className={styles.mobileFooter}>
            <a href="tel:62222422" className={styles.mobilePhone}>
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="18" height="18">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              62 22 24 22
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
