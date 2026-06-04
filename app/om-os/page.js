import PageHero from '@/components/PageHero';
import TrustCard from '@/components/TrustCard';
import Button from '@/components/Button';
import styles from './page.module.css';

export const metadata = {
  title: 'Om os | Lasses EL ApS',
};

export default function OmOs() {
  return (
    <>
      <PageHero 
        title="Om Lasses EL ApS" 
        subtitle="Lasses EL ApS er en autoriseret elinstallatørvirksomhed med base i Svendborg. Vi hjælper kunder med elinstallation, belysning, hvidevarer, SolarVenti, tyverialarmer og udlejning."
      />

      <section className="section">
        <div className={`container ${styles.mainSection}`}>
          <div className={styles.imageWrapper}>
            <img src="/images/Biler_1920.jpg" alt="Lasses EL ApS varevogne" className={styles.image} />
          </div>
          <div className={styles.textContent}>
            <p className={styles.lead}>
              Vi lægger vægt på ordentligt arbejde, god dialog og løsninger, der passer til kundens behov. Som lokal virksomhed er vi nemme at få fat i, og vi hjælper både private og erhverv med små og større opgaver.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-light">
        <div className="container">
          <div className={styles.contentGrid}>
            
            <div className={styles.contentBlock}>
              <h2>Hvem er vi?</h2>
              <div className={styles.ownerProfile}>
                <img src="/images/man.gif" alt="Lasse Meyer (Indehaver)" className={styles.ownerImage} />
                <div>
                  <h3>Lasse Meyer</h3>
                  <p>Autoriseret El-installatør & Indehaver</p>
                </div>
              </div>
              <p>Lasses EL ApS er en lokal elinstallatørvirksomhed i Svendborg med fokus på fagligt arbejde og personlig kontakt.</p>
            </div>

            <div className={styles.contentBlock}>
              <h2>Historien om Lasses EL</h2>
              <p>Lasses EL er stiftet 1. Januar 2011 af Autoriseret El-installatør Lasse Meyer. Siden juli 2012 har virksomheden været omdannet til ApS, og har udover Lasse flere dygtige montører ansat.</p>
              <p>Historien bag Lasses EL bygger på solidt lokalt håndværk, personlig service og en virksomhed, der gennem årene har hjulpet kunder i og omkring Svendborg med små såvel som store el-opgaver.</p>
            </div>

            <div className={styles.contentBlock}>
              <h2>Hvorfor bruge os?</h2>
              <p>Du får en lokal elektriker, der er nem at kontakte, arbejder efter gældende regler og hjælper med løsninger til både private og erhverv. Vi sætter en ære i altid at levere til tiden og aftalt pris.</p>
            </div>

            <div className={styles.contentBlock}>
              <h2>Selskabsoplysninger</h2>
              <ul className={styles.companyInfo}>
                <li><strong>Lasses EL ApS</strong></li>
                <li>Aut. Elinstallatør ApS</li>
                <li>CVR: 30553128</li>
                <li>Adresse: Rytterhaven 4, 5700 Svendborg</li>
                <li>Telefon: 62 22 24 22</li>
                <li>Mobil: 40 37 40 48</li>
                <li>E-mail: info@lasses-el.dk</li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      <section className="section">
        <div className="container text-center">
          <h2 style={{ marginBottom: '2rem' }}>En enkel tilgang</h2>
          <p style={{ maxWidth: '600px', margin: '0 auto 2rem', fontSize: '1.1rem' }}>
            Vi tror på klare aftaler, ærligt arbejde og nem kontakt. Har du en opgave, er du altid velkommen til at ringe eller skrive.
          </p>
          
          <div className={styles.trustGrid}>
            <TrustCard title="Autoriseret elinstallatør" />
            <TrustCard title="Lokal forankring i Svendborg" />
            <TrustCard title="Private og erhverv" />
            <TrustCard title="Direkte kontakt" />
          </div>

          <div style={{ marginTop: '3rem' }}>
            <Button href="/kontakt" variant="primary">Kontakt os</Button>
          </div>
        </div>
      </section>
    </>
  );
}
