import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { PromoPanel } from '@/components/PromoPanel';
import { TileRow } from '@/components/TileRow';
import { AssemblySection } from '@/components/AssemblySection';
import { Testimonial } from '@/components/Testimonial';
import { FooterStrip } from '@/components/FooterStrip';
import { Footer } from '@/components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-cream text-charcoal">
      <Navbar />
      <main>
        <Hero />
        <PromoPanel />
        <TileRow />
        <AssemblySection />
        <Testimonial />
        <FooterStrip />
      </main>
      <Footer />
    </div>
  );
}

export default App;
