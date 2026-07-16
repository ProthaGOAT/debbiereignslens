import { ArrowRight, Video } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-24 md:py-32 bg-surface transition-colors duration-500 border-t border-black/5 dark:border-white/5">
      <div className="mx-auto max-w-7xl px-6 flex flex-col items-center text-center">
        <Video className="h-12 w-12 text-accent mb-6" />
        <h2 className="text-4xl md:text-7xl font-black tracking-tightest mb-6 uppercase italic text-foreground">
          Let's create <br /> magic together.
        </h2>
        <p className="text-foreground/60 mb-10 max-w-lg font-medium text-lg">
          Got questions, project ideas, or just want to say hi? I'm all ears!
        </p>
        <a 
          href="https://linktr.ee/debbiereigns.co" 
          target="_blank" 
          rel="noopener noreferrer"
          className="group flex items-center gap-2 bg-accent hover:scale-105 text-white px-10 py-5 rounded-full font-black text-sm uppercase tracking-widest transition-all shadow-xl shadow-accent/20"
        >
          Let's Collaborate <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>
    </section>
  );
}