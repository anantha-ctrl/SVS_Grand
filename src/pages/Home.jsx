import PageTransition from '../components/ui/PageTransition';
import Hero from '../sections/home/Hero';
import Intro from '../sections/home/Intro';
import SignatureMoment from '../sections/home/SignatureMoment';
import Highlights from '../sections/home/Highlights';
import CTA from '../sections/home/CTA';

export default function Home() {
  return (
    <PageTransition>
      <Hero />
      <Intro />
      <SignatureMoment />
      <Highlights />
      <CTA />
    </PageTransition>
  );
}
