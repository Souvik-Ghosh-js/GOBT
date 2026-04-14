import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import HowWeWork from '@/components/HowWeWork';
import Projects from '@/components/Projects';
import TechStack from '@/components/TechStack';
import Industries from '@/components/Industries';
import WhyUs from '@/components/WhyUs';
import Founder from '@/components/Founder';
import Engagement from '@/components/Engagement';
import FAQ from '@/components/FAQ';
import Blog from '@/components/Blog';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <About />
      <HowWeWork />
      <Projects />
      <TechStack />
      <Industries />
      <WhyUs />
      <Founder />
      <Engagement />
      <FAQ />
      <Blog />
      <CTA />
      <Footer />
      <WhatsAppFloat />
    </main>
  );
}
