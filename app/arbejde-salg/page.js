import PageHero from '@/components/PageHero';
import Button from '@/components/Button';
import ServiceCard from '@/components/ServiceCard';
import styles from './page.module.css';

export const metadata = {
  title: 'Arbejde & Salg | Lasses EL ApS',
};

export default function ArbejdeSalg() {
  const services = [
    {
      title: 'Elinstallation',
      description: 'Vi foretager alle former for el-installationer for private og erhverv. Vi påtager os gerne både små og større opgaver.',
      href: '/arbejde-salg/elinstallation',
      icon: '⚡'
    },
    {
      title: 'Belysning',
      description: 'Lasses EL har igennem tiden løst mange opgaver med forskellige krav til belysning, fra arbejdslys til hyggelys.',
      href: '/arbejde-salg/belysning',
      icon: '💡'
    },
    {
      title: 'Hvidevarer',
      description: 'Vi kan både servicere, reparere, vedligeholde – og sælge nyt, levere og montere.',
      href: '/arbejde-salg/hvidevarer',
      icon: '🧺'
    },
    {
      title: 'SolarVenti',
      description: 'Få et bedre indeklima uden driftsomkostninger med et luftsolvarmeanlæg fra SolarVenti.',
      href: '/arbejde-salg/solar-venti',
      icon: '☀️'
    },
    {
      title: 'Tyverialarmer',
      description: 'Vi tilbyder et uforpligtende konsulentbesøg og et tilbud på den rette tyverialarmløsning.',
      href: '/arbejde-salg/tyverialarmer',
      icon: '🚨'
    }
  ];

  return (
    <>
      <PageHero 
        title="Arbejde & Salg" 
        subtitle="Vælg et af vores arbejdsområder for at læse mere om hvad vi kan tilbyde."
      />

      <section className="section">
        <div className={`container`}>
          <div className={styles.servicesGrid}>
            {services.map((service, index) => (
              <ServiceCard 
                key={index}
                title={service.title}
                description={service.description}
                link={service.href}
                icon={service.icon}
              />
            ))}
          </div>
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className="container text-center">
          <h2>Skal vi hjælpe med din opgave?</h2>
          <p style={{ maxWidth: '600px', margin: '0 auto 2rem', fontSize: '1.1rem' }}>
            Ring eller skriv til os, så tager vi en snak om opgaven.
          </p>
          <Button href="/kontakt" variant="primary">Kontakt Lasses EL</Button>
        </div>
      </section>
    </>
  );
}
