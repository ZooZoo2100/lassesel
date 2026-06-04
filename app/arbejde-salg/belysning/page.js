import PageHero from '@/components/PageHero';
import Button from '@/components/Button';
import styles from '../service-page.module.css';

export const metadata = {
  title: 'Belysning',
  description: 'Få rådgivning og professionel montering af belysning til hjem og erhverv i Svendborg. Vi hjælper med alt fra arbejdslys til hyggelys og tidsstyring.',
  keywords: 'belysning svendborg, elektriker belysning, sensorer, udendørs belysning, lasses el',
  openGraph: {
    title: 'Belysning | Lasses EL ApS',
    description: 'Få rådgivning og professionel montering af belysning.',
    url: 'https://lassesel.dk/arbejde-salg/belysning',
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "Belysning og Lysinstallation",
  "provider": {
    "@type": "LocalBusiness",
    "name": "Lasses EL ApS",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Svendborg",
      "addressCountry": "DK"
    }
  },
  "areaServed": {
    "@type": "City",
    "name": "Svendborg"
  },
  "description": "Rådgivning, salg og montering af indendørs og udendørs belysning, samt opsætning af sensorer og tidsstyring for energioptimering."
};

export default function Belysning() {
  return (
    <>
      <PageHero 
        title="Belysning" 
        subtitle="Den rigtige løsning indenfor belysning er vigtig."
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="section">
        <div className={`container ${styles.contentContainer}`}>
          <div className={styles.iconWrapper}>
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <div className={styles.textContent}>
            <p><strong>Den rigtige løsning indenfor belysning er vigtig.</strong> Lyset har stor betydning for vores dagligdag: Det påvirker os og vores humør – og vores sindsstemning. Lyset er i høj grad med til at bestemme hvad vi ser, hvor godt vi ser – og hvilke farver og detaljer vi oplever.</p>
            <p>Valg af belysning handler ikke kun om lamper, armaturer, spot og pærer. Forskellen mellem behovet for arbejdslys på lager, i produktionsvirksomhed og på kontor er milevid. Behovet i dit hjem er helt anderledes, og alle steder spiller både det æstetiske, det funktionelle og prisen i såvel indkøb som forbrug en rolle.</p>
            <p>Lasses EL har igennem tiden løst mange opgaver med forskellige krav til belysning. Ofte vælger vore kunder selv hvad de gerne vil have, og vi sørger for bestilling og montering. Vi fører stort set intet lager, og er derfor ikke bundet af hverken bestemte leverandører eller ophobede lagervarer – modsat mange andre el-installatører.</p>
            <p>Vi kan også rådgive om tidsstyring af lyset til butikker/butiksvinduer og f.eks. udendørs belysning hos private – og vi har de rigtige løsninger indenfor sensorer, så dit lys tænder og slukker efter behov. Ved at vælge den rette løsning fra start, kan du spare mange penge på sigt – og får mere glæde af din belysning.</p>
          </div>
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className="container">
          <h2>Få hjælp til din belysning</h2>
          <p>Kontakt os for at få rådgivning eller et uforpligtende tilbud.</p>
          <Button href="/kontakt" variant="primary">Kontakt Lasses EL</Button>
        </div>
      </section>
    </>
  );
}
