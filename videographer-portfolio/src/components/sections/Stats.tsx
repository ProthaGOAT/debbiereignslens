import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const statsData =[
  { value: '02+', label: 'YEARS OF EXPERIENCE' },
  { value: '10+', label: 'REPEATED CLIENTS' },
  { value: '60+', label: 'COMPLETED PROJECTS' },
  { value: '20+', label: 'HAPPY CLIENTS' },
];

export default function Stats() {
  return (
    <section className="px-6 py-24 md:px-12 md:py-32 bg-background transition-colors duration-500">
      <div className="mx-auto max-w-7xl grid grid-cols-1 gap-16 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="flex flex-col justify-center">
          <h2 className="text-3xl md:text-5xl font-black tracking-tightest mb-6 uppercase italic text-foreground">
            DEBBIEREIGNSLENS
          </h2>
          <p className="text-lg text-foreground/70 mb-8 leading-relaxed font-medium">
            Established in 2024, I am a passionate, evolving creative that is building a brand that blends storytelling, faith, culture, and aesthetic excellence into one unique voice.
          </p>
          
          {/* THE FIX: Replaced <button> with <Link> */}
          <Link 
            to="/about" 
            className="inline-flex self-start px-10 py-4 bg-accent text-white rounded-full font-bold transition-transform hover:scale-105 shadow-xl shadow-accent/20"
          >
            More About Me
          </Link>
        </motion.div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-20 md:gap-y-32 pt-10 md:pt-0">
          {statsData.map((stat, index) => (
            <motion.div key={index} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative flex flex-col items-center md:items-start">
              <span className="text-7xl md:text-9xl font-black text-foreground opacity-5 dark:opacity-10 absolute -top-10 md:-top-16 left-0 select-none z-0 transition-opacity">
                {stat.value}
              </span>
              <span className="relative z-10 text-[10px] md:text-xs font-black tracking-[0.3em] uppercase text-foreground">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}