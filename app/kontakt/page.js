import PageHero from '@/components/PageHero';
import ContactSection from '@/components/ContactSection';

export const metadata = {
  title: 'Kontakt | Lasses EL ApS',
};

export default function Kontakt() {
  return (
    <>
      <PageHero 
        title="Kontakt Lasses EL ApS" 
        subtitle="Ring eller skriv til os for en uforpligtende snak om din opgave."
      />
      <ContactSection />
    </>
  );
}
