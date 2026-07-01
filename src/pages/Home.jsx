import PageTransition from '../components/ui/PageTransition';
import Hero from '../sections/home/Hero';
import Stats from '../sections/home/Stats';
import AboutPreview from '../sections/home/AboutPreview';
import Experiences from '../sections/home/Experiences';
import CTA from '../sections/home/CTA';

export default function Home() {
  return (
    <PageTransition>
      <Hero />
      <Stats />
      <AboutPreview />
      <Experiences />
      <CTA />
    </PageTransition>
  );
}
