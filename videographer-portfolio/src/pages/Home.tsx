import Hero from '../components/sections/Hero';
import Stats from '../components/sections/Stats';
import LogoMarquee from '../components/sections/LogoMarquee';
import FeaturedProjects from '../components/sections/FeaturedProjects';
import ServicesAccordion from '../components/sections/ServicesAccordion';
import Testimonials from '../components/sections/Testimonials';
import FAQ from '../components/sections/FAQ';
import CTA from '../components/sections/CTA';

export default function Home() {
  return (
    // REMOVED overflow-x-hidden so sticky works perfectly!
    <div className="w-full bg-background">
      <Hero />
      <Stats />
      <LogoMarquee />
      <FeaturedProjects />
      <ServicesAccordion />
      <Testimonials />
      <FAQ />
      <CTA />
    </div>
  );
}