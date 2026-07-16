import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs =[
  { q: "What services do you offer?", a: "I offer full-cycle video production, from concept and scriptwriting to filming and post-production editing." },
  { q: "How much does a video shoot cost?", a: "Pricing varies based on project scope, duration, and equipment needs. Contact me for a custom quote!" },
  { q: "Can you work with a specific budget?", a: "Yes, I love finding creative solutions to produce high-quality work within various budget constraints." },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-32 px-6 bg-background transition-colors duration-500 max-w-4xl mx-auto">
      <h2 className="text-4xl md:text-6xl font-black tracking-tightest mb-16 text-center text-foreground">Curious? Check Out the Scoop! (FAQs)</h2>
      <div className="space-y-4">
        {faqs.map((f, i) => (
          <div key={i} className="border-b border-black/10 dark:border-white/10">
            <button onClick={() => setOpen(open === i ? null : i)} className="flex justify-between w-full py-8 text-left group">
              <span className="text-xl font-bold text-foreground group-hover:text-accent transition-colors">{f.q}</span>
              <span className="text-foreground">{open === i ? <Minus /> : <Plus />}</span>
            </button>
            <AnimatePresence>
              {open === i && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  <p className="pb-8 text-foreground/70 text-lg leading-relaxed">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}