import Link from 'next/link';
import Button from '@/components/Button';
import styles from './page.module.css';

export const metadata = {
  title: 'Lasses EL ApS | Autoriseret elinstallatør i Svendborg',
  description: 'Lasses EL ApS hjælper private og erhverv i Svendborg med elinstallation, belysning, hvidevarer, SolarVenti, tyverialarmer og udlejning.',
};

const services = [
  {
    title: 'Elinstallation',
    short: 'Alt el-arbejde til private og erhverv – fra fejlfinding til nyt byggeri.',
    href: '/arbejde-salg/elinstallation',
    icon: (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    title: 'Belysning',
    short: 'Rådgivning og montering af belysning til hjem, kontor og udendørs.',
    href: '/arbejde-salg/belysning',
    icon: (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
  },
  {
    title: 'Hvidevarer',
    short: 'Service, reparation og salg af hvidevarer. Besøg gratis ved nykøb.',
    href: '/arbejde-salg/hvidevarer',
    icon: (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 2h8a2 2 0 012 2v16a2 2 0 01-2 2H8a2 2 0 01-2-2V4a2 2 0 012-2zm0 4h8M8 10h2m4 0h2M8 14a3 3 0 106 0 3 3 0 00-6 0z" />
      </svg>
    ),
  },
  {
    title: 'SolarVenti',
    short: 'Energifri luftsolvarme mod fugt og skimmelsvamp i sommerhus og hjem.',
    href: '/arbejde-salg/solar-venti',
    icon: (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  },
  {
    title: 'Tyverialarmer',
    short: 'Salg og montering af tyverialarmer til private og erhverv med konsulentbesøg.',
    href: '/arbejde-salg/tyverialarmer',
    icon: (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
];

const trustItems = [
  {
    label: 'Autoriseret',
    sublabel: 'Elinstallatør ApS',
    icon: (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
  },
  {
    label: 'Lokal i Svendborg',
    sublabel: 'Siden 2011',
    icon: (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    label: 'Privat & Erhverv',
    sublabel: 'Alle opgaver',
    icon: (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    label: 'Direkte kontakt',
    sublabel: 'Tlf. 62 22 24 22',
    icon: (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
  },
];

export default function Home() {
  return (
    <>
      {/* ═══════════════════════════════
          HERO  
          ═══════════════════════════════ */}
      <section className={styles.hero}>
        <div className={styles.heroImage}>
          <img src="/images/Biler_1920.jpg" alt="Lasses EL varevogne" />
          <div className={styles.heroOverlay} />
        </div>
        <div className={`container ${styles.heroContent}`}>
          <p className={`eyebrow ${styles.heroEyebrow}`}>Svendborg — siden 2011</p>
          <h1 className={styles.heroTitle}>
            Din lokale<br />
            <span className={styles.heroTitleAccent}>elektriker</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Lasses EL ApS er en autoriseret elinstallatørvirksomhed i Svendborg. Vi hjælper private og erhverv med alt inden for el — hurtigt, fagligt og til aftalt pris.
          </p>
          <div className={styles.heroActions}>
            <Button href="/kontakt" variant="primary">
              Kontakt os i dag
            </Button>
            <Button href="/arbejde-salg" variant="ghost">
              Se vores ydelser
            </Button>
          </div>
          <div className={styles.heroTrustpilot}>
            <a href="https://dk.trustpilot.com/review/www.lassesel.dk" target="_blank" rel="noopener noreferrer">
              <span>Se vores anmeldelser på</span>
              <svg viewBox="0 0 24 24" fill="#00b67a" width="22" height="22">
                <path d="M12 0L15.708 7.509L24 8.718L18 14.562L19.416 22.81L12 18.91L4.584 22.81L6 14.562L0 8.718L8.292 7.509L12 0Z" />
              </svg>
              <strong>Trustpilot</strong>
            </a>
          </div>
        </div>
        {/* Scroll indicator */}
        <div className={styles.scrollHint} aria-hidden="true">
          <div className={styles.scrollDot} />
        </div>
      </section>

      {/* ═══════════════════════════════
          QUICK STATS BAR
          ═══════════════════════════════ */}
      <div className={styles.statsBar}>
        <div className={`container ${styles.statsContainer}`}>
          <div className={styles.statItem}>
            <span className={styles.statNum}>15+</span>
            <span className={styles.statLabel}>Års erfaring</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.statItem}>
            <span className={styles.statNum}>1000+</span>
            <span className={styles.statLabel}>Tilfredse kunder</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.statItem}>
            <span className={styles.statNum}>5</span>
            <span className={styles.statLabel}>Serviceområder</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.statItem}>
            <a href="tel:62222422" className={styles.statPhone}>
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              62 22 24 22
            </a>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════
          SERVICES  
          ═══════════════════════════════ */}
      <section className="section">
        <div className="container">
          <div className={styles.sectionHeader}>
            <p className="eyebrow">Ydelser</p>
            <h2>Det hjælper vi med</h2>
            <p className={styles.sectionSubtitle}>Vi løser en bred vifte af opgaver inden for el-faget. Uanset om det er en lille reparation eller et større projekt, er vi klar.</p>
          </div>

          <div className={styles.servicesGrid}>
            {services.map((service) => (
              <Link key={service.title} href={service.href} className={styles.serviceCard}>
                <div className={styles.serviceCardIcon}>
                  {service.icon}
                </div>
                <h3 className={styles.serviceCardTitle}>{service.title}</h3>
                <p className={styles.serviceCardText}>{service.short}</p>
                <div className={styles.serviceCardArrow}>
                  Læs mere
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="18" height="18">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════
          TRUST STRIP  
          ═══════════════════════════════ */}
      <section className={`section ${styles.trustSection}`}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <p className="eyebrow">Hvorfor vælge os</p>
            <h2>En lokal elektriker du kan stole på</h2>
          </div>
          <div className={styles.trustGrid}>
            {trustItems.map((item) => (
              <div key={item.label} className={styles.trustCard}>
                <div className={styles.trustIcon}>{item.icon}</div>
                <div>
                  <h4 className={styles.trustLabel}>{item.label}</h4>
                  <p className={styles.trustSublabel}>{item.sublabel}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════
          FEATURED SPLIT  
          ═══════════════════════════════ */}
      <section className="section">
        <div className={`container ${styles.splitSection}`}>
          <div className={styles.splitImage}>
            <img src="/images/Biler_1920.jpg" alt="Lasses EL varevogne i Svendborg" />
            <div className={styles.splitImageBadge}>
              <span>Autoriseret</span>
              <span>Elinstallatør</span>
            </div>
          </div>
          <div className={styles.splitContent}>
            <p className="eyebrow">Om os</p>
            <h2>Din tryghed for godt håndværk</h2>
            <p>Lasses EL ApS er stiftet i 2011 af autoriseret el-installatør Lasse Meyer. Vi er en lokal virksomhed med base i Svendborg og hjælper kunder i hele Sydfyn med alle former for el-opgaver.</p>
            <p>Vi sætter en ære i klare aftaler, ærligt arbejde og nem kontakt. Uanset om det er en lille fejl på installationen eller et større nybyggeri, så er der altid en dygtig mand klar.</p>
            <div className={styles.splitChecklist}>
              {['Fagligt uddannet og autoriseret', 'Fast og aftalt pris', 'Hurtig respons og akuthjælp', 'Gratis rådgivning ved besøg'].map(item => (
                <div key={item} className={styles.checklistItem}>
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </div>
              ))}
            </div>
            <Button href="/om-os" variant="secondary">Læs mere om os</Button>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════
          FINAL CTA  
          ═══════════════════════════════ */}
      <section className={styles.ctaSection}>
        <div className={`container ${styles.ctaContent}`}>
          <div>
            <p className={`eyebrow ${styles.ctaEyebrow}`}>Klar til at hjælpe</p>
            <h2 className={styles.ctaTitle}>Har du brug for en elektriker?</h2>
            <p className={styles.ctaSubtitle}>Ring til os eller send en besked. Vi vender tilbage hurtigst muligt.</p>
          </div>
          <div className={styles.ctaActions}>
            <a href="tel:62222422" className={styles.ctaPhone}>
              <span className={styles.ctaPhoneIcon}>
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="28" height="28">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </span>
              <span>
                <small>Ring direkte</small>
                62 22 24 22
              </span>
            </a>
            <Button href="/kontakt" variant="primary">Send en besked</Button>
          </div>
        </div>
      </section>
    </>
  );
}
