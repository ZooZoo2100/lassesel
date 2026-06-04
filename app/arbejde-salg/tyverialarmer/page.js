import PageHero from '@/components/PageHero';
import Button from '@/components/Button';
import styles from '../service-page.module.css';

export const metadata = {
  title: 'Tyverialarmer | Lasses EL ApS',
};

export default function Tyverialarmer() {
  return (
    <>
      <PageHero 
        title="Tyverialarmer" 
        subtitle="Salg og montering af tyverialarmer til private husstande og mindre erhverv."
      />

      <section className="section">
        <div className={`container ${styles.contentContainer}`}>
          <div className={styles.iconWrapper}>
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <div className={styles.textContent}>
            <p><strong>For mange er det værste scenarie man kan forestille sig at komme til et hjem, en butik eller virksomhed, hvor indbrudstyve har været på spil.</strong> Særlig ubehageligt opleves det når andre har rodet i ens private sager, ligesom det kan være sårbart for driften, hvis indbrudstyve har gennemrodet hele butikken, stjålet dyre varer eller forårsaget hærværk.</p>
            <p>Med en af vore tyverialarmer til private husstande og mindre erhverv kan du tage et effektivt skridt til at holde indbrudstyven væk. Og ved indbrud kan du med en alarm og sirene både stresse tyven, påkalde dig naboernes opmærksomhed og selv modtage automatisk besked om at ”alarmen er gået”.</p>
            <p>Vi tilbyder et uforpligtende konsulentbesøg af en af vores montører og giver dig efterfølgende et tilbud på netop den løsning, der passer til dit behov.</p>
          </div>
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className="container">
          <h2>Sikring af dit hjem eller virksomhed</h2>
          <p>Kontakt os for at aftale et uforpligtende konsulentbesøg angående tyverialarmer.</p>
          <Button href="/kontakt" variant="primary">Kontakt Lasses EL</Button>
        </div>
      </section>
    </>
  );
}
