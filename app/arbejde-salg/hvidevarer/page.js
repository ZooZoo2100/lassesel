import PageHero from '@/components/PageHero';
import Button from '@/components/Button';
import styles from '../service-page.module.css';

export const metadata = {
  title: 'Hvidevarer | Lasses EL ApS',
};

export default function Hvidevarer() {
  return (
    <>
      <PageHero 
        title="Hvidevarer" 
        subtitle="Vi kan både servicere, reparere, vedligeholde – og sælge nyt, levere og montere."
      />

      <section className="section">
        <div className={`container ${styles.contentContainer}`}>
          <div className={styles.iconWrapper}>
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v18a1 1 0 001 1h12a1 1 0 001-1V3a1 1 0 00-1-1H6a1 1 0 00-1 1zm0 5h14M8 14a4 4 0 108 0 4 4 0 00-8 0z" />
            </svg>
          </div>
          <div className={styles.textContent}>
            <p><strong>Vi kan både servicere, reparere, vedligeholde – og sælge nyt, levere og montere.</strong></p>
            <p>Vi har stor ekspertise i reparation af alle mærker og typer hvidevarer. Reparation kan foretages enten hos dig eller på vort værksted. Det er kun et spørgsmål om hvad der passer dig bedst. Ofte er der ingen grund til at købe nyt, og vi kan reparere mange forskellige former for hvidevarer.</p>
            <p>Hvis en hvidevare ikke kan laves eller reparationen er for dyr i forhold til at købe nyt, så er vores besøg hos dig GRATIS – så længe du blot køber din nye hvidevare hos os.</p>
            <p>Ved salg af nye apparater er vi ikke bundet til bestemte leverandører og mærker. Vi kan skaffe det meste, og finder gerne den helt rigtige løsning og hvidevare til dig.</p>
          </div>
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className="container">
          <h2>Problemer med dine hvidevarer?</h2>
          <p>Kontakt os for reparation, eller lad os hjælpe dig med at finde og montere nye.</p>
          <Button href="/kontakt" variant="primary">Kontakt Lasses EL</Button>
        </div>
      </section>
    </>
  );
}
