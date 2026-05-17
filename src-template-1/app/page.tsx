import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import TechStack from '@/components/TechStack';
import Projects from '@/components/Projects';
import Differentiator from '@/components/Differentiator';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      {/* Noise texture overlay */}
      <div className="noise-overlay" />

      <Navbar />
      <Hero />
      <About />
      <TechStack />
      <Projects />
      <Differentiator />
      <Contact />
      <Footer />
    </main>
  );
}
