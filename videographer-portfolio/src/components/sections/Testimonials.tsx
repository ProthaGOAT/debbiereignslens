import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const reviews = [
  { 
    text: "Debbie's eye for detail is unmatched. You'd never guess our campaign was shot on a phone. Everything was intentional and perfectly aligned with my brand.", 
    author: "NATHANIEL ADOYI", 
    role: "Founder, FutureIN" 
  },
  { 
    text: "Working with Debbie was a game changer. The turnaround was incredibly fast, the vision was spot on, and our engagement skyrocketed after the launch.", 
    author: "UCHECHI OKORIE", 
    role: "Director, Fynapple Women" 
  },
  {
    text: "She completely elevated our looks! Every piece of clothing was shot beautifully, highlighting the texture and fit perfectly. The video moves so smoothly and tells our brand story flawlessly", 
    author: "MARK FRANKLIN ", 
    role: "Director, Mark Franklin" 
  }
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((prev) => (prev + 1) % reviews.length);
  const prev = () => setIndex((prev) => (prev - 1 + reviews.length) % reviews.length);

  return (
    <section className="py-32 bg-background transition-colors duration-500 px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto relative">
        <h2 className="text-center text-4xl md:text-6xl font-black mb-16 tracking-tightest text-foreground uppercase italic">Client Chronicles</h2>
        
        <div className="relative h-[400px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div key={index} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="absolute w-full p-12 md:p-20 rounded-[3rem] bg-surface border border-black/5 dark:border-white/5 shadow-2xl flex flex-col items-center text-center">
              <Quote className="text-accent mb-8 h-12 w-12 opacity-50" />
              <p className="text-2xl md:text-4xl font-bold tracking-tight mb-10 text-foreground italic">"{reviews[index].text}"</p>
              <h4 className="font-black tracking-widest uppercase text-foreground">{reviews[index].author}</h4>
              <p className="text-accent font-bold text-xs uppercase tracking-[0.3em] mt-1">{reviews[index].role}</p>
            </motion.div>
          </AnimatePresence>

          <div className="absolute top-1/2 -translate-y-1/2 w-full flex justify-between px-4 z-10 md:-mx-12">
            <button onClick={prev} className="p-4 rounded-full bg-foreground text-background hover:bg-accent hover:text-white transition-colors shadow-lg"><ChevronLeft/></button>
            <button onClick={next} className="p-4 rounded-full bg-foreground text-background hover:bg-accent hover:text-white transition-colors shadow-lg"><ChevronRight/></button>
          </div>
        </div>
      </div>
    </section>
  );
}