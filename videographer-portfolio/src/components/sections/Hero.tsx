import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom'; // <-- Added this import
import heroBg from '../../assets/images/hero-bg.jpg';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset:["start start", "end end"]
  });

  const introScale = useTransform(scrollYProgress,[0, 0.4], [1, 0.5]);
  const introOpacity = useTransform(scrollYProgress,[0.2, 0.4],[1, 0]);
  const introRadius = useTransform(scrollYProgress, [0, 0.4],["0rem", "4rem"]);
  const showreelOpacity = useTransform(scrollYProgress, [0.1, 0.35], [0, 1]);
  const showreelScale = useTransform(scrollYProgress,[0.1, 0.4],[0.8, 1]);
  const videoLeftY = useTransform(scrollYProgress,[0, 1], ["80vh", "-40vh"]);
  const videoRightY = useTransform(scrollYProgress, [0, 1], ["100vh", "-20vh"]);

  return (
    <section ref={containerRef} className="relative h-[300vh] bg-background">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        
        {/* REVEALED CONTENT (SHOWREEL) */}
        <motion.div style={{ opacity: showreelOpacity, scale: showreelScale }} className="absolute inset-0 flex items-center justify-center z-0">
          <h2 className="text-[20vw] font-black tracking-tightest text-foreground/10 select-none uppercase italic">SHOWREEL</h2>
        </motion.div>

        {/* VIDEOS (Cloudinary links go here!) */}
        <div className="absolute inset-0 z-10 flex items-center justify-between px-10 md:px-32 pointer-events-none">
          <motion.div style={{ y: videoLeftY }} className="w-[24%] aspect-[9/16] bg-surface rounded-[2.5rem] overflow-hidden shadow-2xl pointer-events-auto">
            {/* PASTE CLOUDINARY URL 1 BELOW */}
            <video 
              src="https://res.cloudinary.com/duzw6z9cv/video/upload/v1784224494/IMG_0228_ehlbpv.mp4" 
              autoPlay muted loop playsInline 
              className="h-full w-full object-cover" 
            />
          </motion.div>
          <motion.div style={{ y: videoRightY }} className="w-[24%] aspect-[9/16] bg-surface rounded-[2.5rem] overflow-hidden shadow-2xl pointer-events-auto">
            {/* PASTE CLOUDINARY URL 2 BELOW */}
            <video 
              src="https://res.cloudinary.com/duzw6z9cv/video/upload/v1784224995/IMG_1992_zaovdj.mp4" 
              autoPlay muted loop playsInline 
              className="h-full w-full object-cover" 
            />
          </motion.div>
        </div>
         

        {/* TOP INTRO CARD */}
        <motion.div 
          style={{ scale: introScale, opacity: introOpacity, borderRadius: introRadius }}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center overflow-hidden bg-black"
        >
          <img src={heroBg} className="absolute inset-0 h-full w-full object-cover opacity-40 blur-[80px] scale-125" alt="Ambient Background" />
          <img src={heroBg} className="absolute inset-0 h-full w-full object-contain opacity-100" alt="Debbie Reigns at work" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

          <div className="relative z-30 px-6 max-w-5xl mt-auto mb-16 md:mb-24">
            <h1 className="text-5xl md:text-[5.5rem] font-black tracking-tightest text-white mb-6 leading-[0.9] uppercase italic drop-shadow-2xl">
              Turning Video into <br /> Vibrant Conversations.
            </h1>
            <p className="text-white/80 text-lg md:text-xl font-medium max-w-xl mx-auto mb-10 drop-shadow-lg">
              We're your friendly video wizards creating fantastic commercials and social ads.
            </p>
            
            {/* THE FIX: Replaced <button> with <Link> */}
            <Link 
              to="/contact" 
              className="inline-block px-12 py-5 bg-accent text-white rounded-full font-black text-sm uppercase tracking-widest hover:scale-105 transition-transform shadow-xl shadow-accent/20"
            >
              Get In Touch
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}