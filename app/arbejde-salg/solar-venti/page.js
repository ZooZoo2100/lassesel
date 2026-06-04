import PageHero from '@/components/PageHero';
import Button from '@/components/Button';
import styles from '../service-page.module.css';

export const metadata = {
  title: 'SolarVenti | Lasses EL ApS',
};

export default function SolarVenti() {
  return (
    <>
      <PageHero 
        title="SolarVenti" 
        subtitle="SolarVenti er et moderne luftsolvarmeanlæg, som helt uden driftsomkostninger kan give dig bedre indeklima."
      />

      <section className="section">
        <div className={`container ${styles.contentContainer}`}>
          <div className={styles.iconWrapper}>
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </div>
          <div className={styles.textContent}>
            <p><strong>SolarVenti er et moderne luftsolvarmeanlæg, som helt uden driftsomkostninger kan give dig bedre indeklima.</strong> SolarVenti sørger for varme til for eksempel fritidshuse, sommerhuse, kældre, poolhuse – og også helårsbeboelse. SolarVenti sørger automatisk for udskiftning af husets luft, og hindrer dermed fugt, dårligt indeklima og dermed også udvikling af sundhedsskadelig skimmelsvamp på vægge og i bygningsværk. Med et rigtig dimensioneret solvarmeanlæg kan du slippe for dårligt indeklima med klam og muggen lugt.</p>
            <p>Du kan læse mere om mulighederne på <a href="https://www.solarventi.dk" target="_blank" rel="noopener noreferrer" style={{color: 'var(--primary)', textDecoration: 'underline'}}>www.solarventi.dk</a></p>
            <p>Lasses EL forhandler, leverer og monterer SolarVenti-anlæg – lad os give dig et bud på en god løsning.</p>
          </div>
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className="container">
          <h2>Få et bedre indeklima</h2>
          <p>Kontakt os og lad os give dig et bud på en god SolarVenti løsning.</p>
          <Button href="/kontakt" variant="primary">Kontakt Lasses EL</Button>
        </div>
      </section>
    </>
  );
}
