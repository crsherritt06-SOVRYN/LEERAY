import { useRef } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { ServiceSteps } from './components/sections/ServiceSteps';
import { LeadSection } from './components/sections/LeadSection';
import { CommonPests } from './components/sections/CommonPests';
import { TrustSection } from './components/sections/TrustSection';

export default function App() {
  const formRef = useRef<HTMLDivElement>(null);

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className="min-h-screen selection:bg-red-200 selection:text-red-900">
      <Navbar onContactClick={scrollToForm} />
      
      <main>
        <Hero onContactClick={scrollToForm} />
        <CommonPests />
        <TrustSection />
        <ServiceSteps />
        <LeadSection formRef={formRef} />
      </main>

      <Footer />
      
    </div>
  );
}
