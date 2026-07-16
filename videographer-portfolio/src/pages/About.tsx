import { motion } from 'framer-motion';
import { Music, CircleCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import FAQ from '../components/sections/FAQ';

import aboutProfile from '../assets/images/about-profile.jpg';
import aboutVisionary from '../assets/images/about-visionary.jpg';
import aboutBts from '../assets/images/about-bts.jpg';

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

const values =[
  { num: '01', title: 'Creativity', desc: 'We believe in the power of imagination and creative thinking. We strive to infuse innovation and originality into everything we do.' },
  { num: '02', title: 'Quality', desc: 'Excellence is non-negotiable. I am committed to producing high-resolution, well-composed videos with clear storytelling.' },
  { num: '03', title: 'Timeliness', desc: 'Efficient workflow management that ensures prompt project delivery without sacrificing the final quality.' },
  { num: '04', title: 'Integrity', desc: 'Working with honesty and transparency, respecting client briefs, timelines, and creative boundaries.' },
];

const benefits =[
  { title: "Exceptional Creativity", desc: "Clients choose us for our unparalleled creative prowess. We breathe life into ideas." },
  { title: "Proven Track Record", desc: "My portfolio is a testament to my success. I've consistently delivered results." },
  { title: "Collaborative Approach", desc: "I don't just work for my clients; I work with them. My collaborative spirit ensures partnership." },
  { title: "Innovative Solutions", desc: "We're known for pushing boundaries and finding innovative solutions." },
  { title: "Audience-Attracting Result", desc: "Captivating, compelling content that draws in your ideal audience." },
  { title: "Attention to Detail", desc: "I obsess over the finer points. Every frame, every edit, every sound is carefully crafted." },
];

export default function About() {
  return (
    <div className="bg-background min-h-screen pt-40 pb-12 w-full overflow-hidden transition-colors duration-500">
      
      <section className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 mb-32">
        <div className="lg:col-span-4">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="bg-surface rounded-[2.5rem] p-6 shadow-2xl shadow-black/5 border border-black/5 dark:border-white/10 lg:sticky lg:top-32">
            <div className="relative w-full aspect-[4/5] rounded-[2rem] overflow-hidden mb-8">
              <img src={aboutProfile} alt="Profile" className="w-full h-full object-cover" />
              <div className="absolute bottom-4 left-4 bg-background/80 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2 text-[10px] font-black uppercase tracking-widest shadow-lg">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> Available for work
              </div>
            </div>
            <h2 className="text-2xl font-black tracking-tightest mb-1 text-foreground">debbiereignslens</h2>
            <p className="text-foreground/50 font-bold text-xs uppercase tracking-wider mb-8">Cinematographer & Editor</p>
            <div className="flex gap-4 mb-8">
              <a href="https://www.instagram.com/debbiereignslens/" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-accent/10 text-accent flex items-center justify-center hover:bg-accent hover:text-white transition-all"><InstagramIcon /></a>
              <a href="https://www.tiktok.com/@debbiereigns_" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-accent/10 text-accent flex items-center justify-center hover:bg-accent hover:text-white transition-all"><Music size={20} /></a>
            </div>
            
            {/* FIXED: Replaced Button with Link to /contact */}
            <Link to="/contact" className="block text-center w-full py-4 bg-foreground text-background rounded-full font-black text-sm uppercase tracking-widest hover:bg-accent hover:text-white transition-all shadow-xl shadow-accent/10">
              Connect with me
            </Link>
          </motion.div>
        </div>

        <div className="lg:col-span-8 flex flex-col justify-center">
          <motion.h1 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-3xl md:text-5xl font-bold tracking-tight text-foreground leading-[1.2] mb-20">
            Hi, I'm Peters Deborah Enyonam, a passionate mobile videographer dedicated to bringing stories to life through engaging and high-quality mobile videography. <br/><br/>
            I specialize in crafting videos that capture attention and create impact.
          </motion.h1>

          <div className="grid grid-cols-2 gap-y-24 gap-x-12 pt-10">
            {[ { n: "02+", l: "YEARS OF EXPERIENCE" }, { n: "10+", l: "REPEATED CLIENTS" }, { n: "60+", l: "COMPLETED PROJECTS" }, { n: "20+", l: "HAPPY CLIENTS" } ].map((s, i) => (
              <div key={i} className="relative flex flex-col items-start pt-6">
                <span className="text-8xl md:text-9xl font-black text-foreground opacity-5 dark:opacity-10 absolute -top-10 left-0 select-none z-0 tracking-tighter">{s.n}</span>
                <span className="relative z-10 font-black tracking-[0.2em] text-[10px] md:text-xs text-foreground uppercase">{s.l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-12 gap-16 items-center mb-32 pt-20 border-t border-black/5 dark:border-white/5">
        <div className="md:col-span-4 rounded-[3rem] overflow-hidden grayscale aspect-square shadow-2xl">
          <img src={aboutVisionary} className="w-full h-full object-cover" alt="Working" />
        </div>
        <div className="md:col-span-8">
          <p className="text-2xl md:text-5xl font-bold leading-[1.1] tracking-tightest text-foreground uppercase italic">
            The best storyteller, visionary, and creative dreamer who turns your ideas into cinematic adventures.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-12 mb-40">
        <h2 className="text-center text-foreground/30 font-black tracking-[0.3em] text-xs uppercase mb-24">My Values: The Secret Sauce</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-32">
          {values.map((v, i) => (
            <div key={i} className="relative">
              <span className="absolute -top-20 -left-6 text-[10rem] md:text-[12rem] font-black text-foreground opacity-5 dark:opacity-10 select-none leading-none z-0">{v.num}</span>
              <div className="relative z-10 pl-6">
                <h3 className="text-4xl font-black tracking-tightest mb-6 text-foreground italic uppercase">0{i+1}. {v.title}</h3>
                <p className="text-foreground/60 text-lg leading-relaxed font-medium">{v.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-surface py-32 border-y border-black/5 dark:border-white/5 mb-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-5xl md:text-7xl font-black tracking-tightest mb-12 text-foreground leading-none">HOW I <br/> WORK.</h2>
            <p className="text-xl text-foreground/70 leading-relaxed font-medium mb-8">
              I transform ideas into captivating visual stories using the art of mobile filmmaking. Every project starts with understanding your vision at its core.
            </p>
            <p className="text-xl text-foreground/70 leading-relaxed font-medium">
              From concept to final cut, each frame is intentional, and every edit is executed with purpose.
            </p>
          </div>
          
          {/* FIXED: CLEAN LOOPING VIDEO PLAYER */}
          <div className="relative aspect-video rounded-[3rem] bg-black overflow-hidden flex items-center justify-center group shadow-2xl">
            <video 
              src="https://res.cloudinary.com/duzw6z9cv/video/upload/v1784233942/IMG_0238_onlval.mp4" 
              poster={aboutBts}
              autoPlay 
              muted 
              loop 
              playsInline
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLVideoElement).style.display = 'none';
              }}
            />
            {/* Fallback image if the video fails to load */}
            <div className="absolute inset-0 z-[-1]">
              <img src={aboutBts} className="w-full h-full object-cover opacity-60" alt="BTS" />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 mb-40 text-center">
        <h2 className="text-5xl md:text-8xl font-black tracking-tightest mb-24 text-foreground leading-none uppercase italic">WHY ME?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12 text-left mb-24">
          {benefits.map((b, i) => (
            <div key={i} className="flex gap-4 p-8 rounded-[2rem] bg-surface border border-black/5 dark:border-white/5 hover:border-accent transition-colors group">
              <CircleCheck className="w-6 h-6 text-accent shrink-0 group-hover:scale-125 transition-transform" />
              <div>
                <h4 className="font-bold tracking-tight mb-2 text-foreground uppercase italic">{b.title}</h4>
                <p className="text-foreground/60 text-sm leading-relaxed font-medium">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-2xl md:text-4xl font-bold text-foreground leading-tight italic mb-20">
          People hire me because I bring the <span className="text-accent">'wow again'</span> to every project.
        </p>
      </section>

      <FAQ />

      <div className="w-full py-12 border-t border-black/5 dark:border-white/5 overflow-hidden flex whitespace-nowrap bg-surface mt-20">
        <motion.div animate={{ x:[0, -1000] }} transition={{ repeat: Infinity, ease: "linear", duration: 20 }} className="flex items-center gap-12 px-6">
          {[...Array(8)].map((_, i) => (
             <h2 key={i} className="text-5xl md:text-7xl font-black tracking-tightest text-foreground/5 uppercase italic flex items-center gap-12">
               VFX <span className="text-accent">•</span> FILMING <span className="text-accent">•</span> SCRIPTWRITING <span className="text-accent">•</span> SOUND DESIGN <span className="text-accent">•</span>
             </h2>
          ))}
        </motion.div>
      </div>

    </div>
  );
}