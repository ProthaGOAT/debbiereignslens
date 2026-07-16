import { motion } from 'framer-motion';

// Generic placeholder brands (mostly dark/black logos)
const brandLogos = [
  "https://upload.wikimedia.org/wikipedia/commons/2/20/Adidas_Logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg",
  "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
  "https://upload.wikimedia.org/wikipedia/commons/e/e8/Tesla_logo.png",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Spotify_icon.svg/120px-Spotify_icon.svg.png?_=20220821125323",
];

export default function LogoMarquee() {
  const marqueeItems = [...brandLogos, ...brandLogos, ...brandLogos];

  return (
    <section className="py-24 overflow-hidden bg-background transition-colors duration-500 border-y border-black/5 dark:border-white/5">
      <div className="mx-auto max-w-7xl px-6 md:px-12 mb-12 text-center">
        <h3 className="text-2xl md:text-4xl font-black tracking-tightest uppercase italic text-foreground">
          Trusted by Esteemed Brands
        </h3>
      </div>

      <div className="relative w-full flex overflow-hidden py-10 bg-background transition-colors duration-500">
        {/* Fade gradients */}
        <div className="absolute left-0 top-0 z-10 h-full w-32 bg-gradient-to-r from-background to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 z-10 h-full w-32 bg-gradient-to-l from-background to-transparent pointer-events-none" />

        <motion.div 
          className="flex whitespace-nowrap items-center gap-24 md:gap-32 px-8"
          animate={{ x: [0, -1500] }} 
          transition={{ repeat: Infinity, ease: "linear", duration: 25 }}
        >
          {marqueeItems.map((logoUrl, idx) => (
            <div key={idx} className="flex items-center justify-center min-w-[120px] h-20">
              <img 
                src={logoUrl} 
                alt="Brand Logo" 
                // THE FIX: Added `dark:invert` and `dark:opacity-60`. 
                // This turns black logos white in dark mode and makes them slightly brighter!
                className="max-h-full max-w-full object-contain grayscale opacity-40 dark:invert dark:opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}