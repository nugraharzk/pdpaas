import About from '@/components/elements/About';
import Contact from '@/components/elements/Contact';
import FAQ from '@/components/elements/FAQ';
import Footer from '@/components/elements/Footer';
import Header from '@/components/elements/Header';
import Hero from '@/components/elements/Hero';
import Pricing from '@/components/elements/Pricing';
import RegistrationSteps from '@/components/elements/RegistrationSteps';
import Testimonial from '@/components/elements/Testimonial';
import UUCard from '@/components/elements/UUCard/UUCard';
import Violation from '@/components/elements/Violation';
import Why from '@/components/elements/Why';
import { Separator } from '@/components/ui/separator';

const Separate = () => (
  <div className="max-w-8xl mx-auto my-4 px-20">
    <Separator />
  </div>
);

const Home = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <About />
        <UUCard />
        <Violation />
        <Separate />
        <Why />
        <Separate />
        <RegistrationSteps />
        <Separate />
        <Pricing />
        <FAQ />
        <Testimonial
          image="https://images.unsplash.com/photo-1630283017802-785b7aff9aac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzYxMDU4NjUxfDA&ixlib=rb-4.1.0&q=80&w=1080"
        />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default Home;
