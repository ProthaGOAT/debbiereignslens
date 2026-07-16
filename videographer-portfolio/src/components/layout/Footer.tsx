import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-surface text-foreground px-6 py-16 md:px-12 transition-colors duration-500 border-t border-black/5 dark:border-white/5">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 className="text-lg font-black mb-6 uppercase tracking-widest text-accent">Contact</h3>
            <div className="flex flex-col gap-4 text-foreground/60 font-bold">
              <a href="mailto:debbiereigns.co@gmail.com" className="hover:text-foreground transition-colors">debbiereigns.co@gmail.com</a>
              <a href="tel:+2348125715794" className="hover:text-foreground transition-colors">+234 812 571 5794</a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-black mb-6 uppercase tracking-widest text-accent">Quick Links</h3>
            <div className="flex flex-col gap-4 text-foreground/60 font-bold">
              <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
              <Link to="/about" className="hover:text-foreground transition-colors">About</Link>
              <Link to="/projects" className="hover:text-foreground transition-colors">Projects</Link>
              <Link to="/services" className="hover:text-foreground transition-colors">Services</Link>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-black mb-6 uppercase tracking-widest text-accent">Socials</h3>
            <div className="flex flex-col gap-4 text-foreground/60 font-bold">
              <a href="https://www.instagram.com/debbiereignslens/" target="_blank" className="flex items-center gap-2 hover:text-foreground transition-colors">Instagram <ArrowRight className="w-4 h-4" /></a>
              <a href="https://www.tiktok.com/@debbiereigns_" target="_blank" className="flex items-center gap-2 hover:text-foreground transition-colors">TikTok <ArrowRight className="w-4 h-4" /></a>
              <a href="https://linktr.ee/debbiereigns.co" target="_blank" className="flex items-center gap-2 hover:text-foreground transition-colors">Linktree <ArrowRight className="w-4 h-4" /></a>
            </div>
          </div>
        </div>
        <div className="mt-20 text-center text-foreground/20 text-[10px] font-black uppercase tracking-[0.5em]">
          © 2025 DEBBIEREIGNS.CO — ALL RIGHTS RESERVED
        </div>
      </div>
    </footer>
  );
}