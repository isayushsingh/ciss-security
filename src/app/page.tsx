import Carousel from '@/components/Carousel';
import ScrollReveal from '@/components/ScrollReveal';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import Services from '@/components/sections/Services';
import WhyUs from '@/components/sections/WhyUs';
import About from '@/components/sections/About';
import Contact from '@/components/sections/Contact';

export default function Home() {
  return (
    <>
      <ScrollReveal />
      <Navbar />
      <Hero />
      <Carousel />
      <Services />
      <WhyUs />
      <About />
      <Contact />
      <Footer />
    </>
  );
}
