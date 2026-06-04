import Link from 'next/link';
import Image from 'next/image';
import styles from './Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const services = [
    { name: 'Elinstallation', href: '/arbejde-salg/elinstallation' },
    { name: 'Belysning', href: '/arbejde-salg/belysning' },
    { name: 'Hvidevarer', href: '/arbejde-salg/hvidevarer' },
    { name: 'SolarVenti', href: '/arbejde-salg/solar-venti' },
    { name: 'Tyverialarmer', href: '/arbejde-salg/tyverialarmer' },
  ];

  return (
    <footer className={styles.footer}>
      {/* Top accent */}
      <div className={styles.topAccent} />

      <div className={`container ${styles.footerGrid}`}>

        {/* Column 1: Logo & About */}
        <div className={styles.brand}>
          <Link href="/" aria-label="Gå til forsiden">
            <Image
              src="/images/logo_Info.gif"
              alt="Lasses EL ApS Logo"
              width={160}
              height={78}
              className={styles.logo}
            />
          </Link>
          <p className={styles.tagline}>
            Autoriseret elinstallatørvirksomhed med base i Svendborg. Vi hjælper private og erhverv siden 2011.
          </p>
          <a
            href="https://www.facebook.com/Elektrikersvendborg/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.fbLink}
            aria-label="Besøg os på Facebook"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
            Følg os på Facebook
          </a>
          
          <a
            href="https://dk.trustpilot.com/review/www.lassesel.dk"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.trustpilotLink}
            aria-label="Læs vores anmeldelser på Trustpilot"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
              <path d="M12 0L15.708 7.509L24 8.718L18 14.562L19.416 22.81L12 18.91L4.584 22.81L6 14.562L0 8.718L8.292 7.509L12 0Z" />
            </svg>
            Læs anmeldelser på Trustpilot
          </a>
        </div>

        {/* Column 2: Ydelser */}
        <div className={styles.column}>
          <h4 className={styles.columnTitle}>Ydelser</h4>
          <ul className={styles.list}>
            {services.map(s => (
              <li key={s.href}>
                <Link href={s.href} className={styles.footerLink}>{s.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Links */}
        <div className={styles.column}>
          <h4 className={styles.columnTitle}>Sider</h4>
          <ul className={styles.list}>
            <li><Link href="/" className={styles.footerLink}>Forside</Link></li>
            <li><Link href="/arbejde-salg" className={styles.footerLink}>Arbejde &amp; Salg</Link></li>
            <li><Link href="/udlejning" className={styles.footerLink}>Udlejning</Link></li>
            <li><Link href="/om-os" className={styles.footerLink}>Om os</Link></li>
            <li><Link href="/kontakt" className={styles.footerLink}>Kontakt</Link></li>
          </ul>
        </div>

        {/* Column 4: Contact */}
        <div className={styles.column}>
          <h4 className={styles.columnTitle}>Kontakt</h4>
          <address className={styles.address}>
            <div className={styles.contactItem}>
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="16" height="16">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>Rytterhaven 4, 5700 Svendborg</span>
            </div>
            <div className={styles.contactItem}>
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="16" height="16">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <a href="tel:62222422" className={styles.contactLink}>62 22 24 22</a>
            </div>
            <div className={styles.contactItem}>
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="16" height="16">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
              <a href="tel:40374048" className={styles.contactLink}>40 37 40 48</a>
            </div>
            <div className={styles.contactItem}>
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="16" height="16">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <a href="mailto:info@lasses-el.dk" className={styles.contactLink}>info@lasses-el.dk</a>
            </div>
          </address>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className={styles.bottomBar}>
        <div className={`container ${styles.bottomContent}`}>
          <p>© {currentYear} Lasses EL ApS · CVR: 30553128 · Alle rettigheder forbeholdes</p>
          <p>Designet &amp; bygget af Antigravity</p>
        </div>
      </div>
    </footer>
  );
}
