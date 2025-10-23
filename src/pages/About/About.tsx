import AboutComponents from '@/components/elements/About';
import Contact from '@/components/elements/Contact';
import DataDefinition from '@/components/elements/DataDefinition';
import Footer from '@/components/elements/Footer';
import Glance from '@/components/elements/Glance';
import Header from '@/components/elements/Header';
import Rights from '@/components/elements/Rights';
import Risk from '@/components/elements/Risk';
import Roles from '@/components/elements/Roles';
import Solution from '@/components/elements/Solution';
import Violation from '@/components/elements/Violation';
import { Separator } from '@/components/ui/separator';

const Separate = () => (
  <div className="max-w-8xl mx-auto px-20">
    <Separator />
  </div>
);

const About = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <AboutComponents />
        <Separate />
        <Glance />
        <Separate />
        <DataDefinition />
        <Separate />
        <Roles />
        <Separate />
        <Rights />
        <Separate />
        <Risk />
        <Violation learnMore={false} />
        <Separate />
        <Solution />
        <Contact variant='light' />
      </main>
      <Footer />
    </div>
  );
};

export default About;
