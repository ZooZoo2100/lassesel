import PageHero from '@/components/PageHero';
import Button from '@/components/Button';
import styles from './page.module.css';

export const metadata = {
  title: 'Udlejning | Lasses EL ApS',
};

export default function Udlejning() {
  return (
    <>
      <PageHero 
        title="Udlejning" 
        subtitle="Málaga Sydspanien - Dejlig feriebolig til leje."
      />

      <section className="section">
        <div className={`container ${styles.grid}`}>
          
          <div className={styles.content}>
            <h2>Casa Strohm i Málaga</h2>
            <p>I Urbanisationen Cerros del Aguila, med smuk udsigt over bjergene, udlejer vi huset Casa Strohm.</p>
            <p>Huset er 100 m² og rummer alt hvad man behøver til den perfekte ferie.</p>
            <ul className={styles.featureList} style={{ listStyle: 'none', padding: 0, margin: '1.5rem 0' }}>
              <li style={{ paddingBottom: '0.5rem' }}>✓ Plads til 6 personer</li>
              <li style={{ paddingBottom: '0.5rem' }}>✓ 3 soveværelser og 2 bad</li>
              <li style={{ paddingBottom: '0.5rem' }}>✓ Privat pool, have og stor terrasse med grill</li>
              <li style={{ paddingBottom: '0.5rem' }}>✓ Aircondition og gratis WiFi</li>
              <li style={{ paddingBottom: '0.5rem' }}>✓ Kort afstand til restaurant (116m) og bar/supermarked (204m)</li>
            </ul>
            <p>Bemærk: Det ene soveværelse er på 1. sal. Ungdomsgrupper og husdyr er ikke tilladt.</p>

            {/* Gallery */}
            <div className={styles.gallery}>
              <img src="https://casastrohm.dk/wp-content/uploads/2023/12/Forside-1024x576.jpg" alt="Casa Strohm udendørs med pool" className={`${styles.galleryImg} ${styles.galleryImgMain}`} />
              <img src="https://casastrohm.dk/wp-content/uploads/2023/12/IMG_3756-scaled.jpg" alt="Casa Strohm stue" className={styles.galleryImg} />
              <img src="https://casastrohm.dk/wp-content/uploads/2023/12/IMG_3769-scaled.jpg" alt="Casa Strohm soveværelse" className={styles.galleryImg} />
              <img src="https://casastrohm.dk/wp-content/uploads/2023/12/IMG_3771-scaled.jpg" alt="Casa Strohm køkken" className={styles.galleryImg} />
              <img src="https://casastrohm.dk/wp-content/uploads/2023/12/IMG_3789-scaled.jpg" alt="Casa Strohm udsigt over bjergene" className={styles.galleryImg} />
            </div>
          </div>

          <div className={styles.ctaBox}>
            <h2>Se mere og book</h2>
            <p>Gå til vores dedikerede hjemmeside for at se billeder, tjekke ledige perioder i kalenderen og booke din ferie.</p>
            <div className={styles.actions} style={{ marginTop: '2rem' }}>
              <Button href="https://casastrohm.dk/" target="_blank" rel="noopener noreferrer" variant="primary">
                Gå til CasaStrohm.dk
              </Button>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
