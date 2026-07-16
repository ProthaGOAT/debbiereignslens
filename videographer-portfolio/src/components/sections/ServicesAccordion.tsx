import { motion } from 'framer-motion';

import industry1 from '../../assets/images/industry-1.jpg';
import industry2 from '../../assets/images/industry-2.jpg';
import industry3 from '../../assets/images/industry-3.jpg';
import industry4 from '../../assets/images/industry-4.jpg';

const industries =[
  { title: 'Corporate Videos', desc: 'Enhance your brand\'s impact with our corporate video expertise.', image: industry1 },
  { title: 'Event Documentaries', desc: 'Capturing memories that last forever with cinematic precision.', image: industry2 },
  { title: 'Entertainment & Narrative', desc: 'Bringing stories to life through creative direction.', image: industry3 },
  { title: 'Commercials & Ads', desc: 'High-impact visual content designed to convert.', image: industry4 },
];

export default function ServicesAccordion() {
  return (
    <section className="py-32 bg-background transition-colors duration-500 px-6 md:px-12 border-y border-black/5 dark:border-white/5">
      <div className="max-w-7xl mx-auto text-center mb-20">
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tightest text-accent">
          We're Video Pros in Many Industries!
        </motion.h2>
      </div>
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        {industries.map((item, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="relative group overflow-hidden rounded-[3rem] aspect-[16/10] bg-surface shadow-xl border border-black/5 dark:border-white/10">
            <img src={item.image} alt={item.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/90 group-hover:from-black/60 transition-colors duration-500" />
            <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-between text-white z-10">
              <h3 className="text-3xl md:text-5xl font-black tracking-tightest uppercase italic">{item.title}</h3>
              <p className="max-w-md text-sm md:text-lg opacity-80 leading-relaxed font-medium">{item.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}