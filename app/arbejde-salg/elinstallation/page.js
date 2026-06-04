import PageHero from '@/components/PageHero';
import Button from '@/components/Button';
import styles from '../service-page.module.css';

export const metadata = {
  title: 'Elinstallation',
  description: 'Autoriseret elinstallation for private og erhverv i Svendborg. Vi hjælper med nybyggeri, renovering og udskiftning af relæer.',
  keywords: 'elinstallation svendborg, elektriker sydfyn, udskiftning af relæ, el-arbejde, nybyggeri el',
  openGraph: {
    title: 'Elinstallation | Lasses EL ApS',
    description: 'Autoriseret elinstallation for private og erhverv i Svendborg.',
    url: 'https://lassesel.dk/arbejde-salg/elinstallation',
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "Elinstallation",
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
  "description": "Autoriseret elinstallation for private og erhverv. Nybyggeri, renovering, udskiftning af relæer og generel el-rådgivning."
};

export default function Elinstallation() {
  return (
    <>
      <PageHero 
        title="Elinstallation" 
        subtitle="Vi foretager alle former for el-installationer for private og erhverv."
      />
      
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="section">
        <div className={`container ${styles.contentContainer}`}>
          <div className={styles.iconWrapper}>
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div className={styles.textContent}>
            <p><strong>Lasses EL</strong> foretager alle former for el-installationer for private og erhverv. Vi påtager os gerne både små og større opgaver. Vi ved hvor vigtig strøm er for alle, og derfor er vi ikke for fine til at ordne småtingene, ligesom vi gerne siger ja tak til de større opgaver.</p>
            <p>Vi laver både ny-installationer, og sikrer, forbedrer, kontrollerer og udskifter på bestående installationer – alt efter dine ønsker. Vi kan rådgive dig om din installation, og ofte kan vi finde steder hvor du enten kan spare på strømforbruget eller få en mere sikker løsning, end du har I dag.</p>
            <p>Således er det aldrig en dårlig idé at hente en af vore elektrikere ind i dit hjem eller din virksomhed.</p>
            <p><strong>For os er opgavens størrelse underordnet:</strong></p>
            <p>Ved større opgaver og entrepriser råder vi over forskellige medarbejdere med forskellige kompetencer, så der altid er den rette mand til at rådgive og tage styringen på den konkrete opgave.</p>
            <p>Ved mindre opgaver kan vi altid sende den helt rette medarbejder, og vi har næsten altid en disponibel mand klar til at komme til dig. Uanset om det skal være i dag, i denne uge eller i løbet af måneden. Ofte kan vi også sende en mand af sted lige med det samme, hvis der er akutte problemer.</p>
            <p>En gennemgang af din gamle el-installation kan være alle pengene værd. Vi rådgiver f.eks. om udskiftning af relæer og opdatering af dine installationer, måske med strømbesparende sensorer og tidsstyring, så du kan spare på strømmen og dermed pengene.</p>
            <p>I nybyggeri og ved store renoveringer kan vi fra byggestart rådgive og vejlede, så du får fuld udnyttelse af både nutidens og fremtidens mange spændende nye løsning indenfor vores brancheområde.</p>
            <p>Med til el-installation i dag hører også installation af edb-netværk, antenne og telefoni – og andre slags former kabeltræk og installation kan vi også klare. Uanset om du er privat- eller erhvervs-kunde kan det ofte være en fordel at få lavet den komplette installation af os. En elektriker, som er i gang med kabeltromlerne hver dag, er billigere end en teleoperatør, antennemand eller IT-mand, som skal rykke ud for en mindre opgave.</p>
          </div>
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className="container">
          <h2>Skal vi hjælpe med din elinstallation?</h2>
          <p>Ring eller skriv til os, så tager vi en snak om opgaven.</p>
          <Button href="/kontakt" variant="primary">Kontakt Lasses EL</Button>
        </div>
      </section>
    </>
  );
}
