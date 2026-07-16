import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lightbulb, FileText, LayoutTemplate, Camera, Smartphone, Video, Scissors, Palette, Volume2, ArrowRight } from 'lucide-react';
import FAQ from '../components/sections/FAQ';
import CTA from '../components/sections/CTA';

import servicePre1 from '../assets/images/service-pre-1.jpg';
import servicePre2 from '../assets/images/service-pre-2.jpg';
import serviceProd1 from '../assets/images/service-prod-1.jpg';
import serviceProd2 from '../assets/images/service-prod-2.jpg';
import servicePost1 from '../assets/images/service-post-1.jpg';
import servicePost2 from '../assets/images/service-post-2.jpg';

const phases =[
  {
    id: "pre", title: "Pre-Production", description: "This is where your vision starts taking shape before the cameras even roll.", bgColor: "bg-background",
    images: [ servicePre1, servicePre2 ],
    items:[
      { icon: <Lightbulb />, title: "Concept Development", desc: "Brainstorming ideas and concepts that align with your goals." },
      { icon: <FileText />, title: "Scriptwriting", desc: "I craft compelling narratives that effectively convey your message." },
      { icon: <LayoutTemplate />, title: "Storyboarding", desc: "Outlining the visual sequence, shot angles, and transitions." },
    ]
  },
  {
    id: "prod", title: "Production", description: "This is where your video project comes to life. High-quality 4K filming.", bgColor: "bg-surface",
    images: [ serviceProd1, serviceProd2 ],
    items:[
      { icon: <Camera />, title: "Filming", desc: "Capturing high-quality footage on mobile, tailored for any platform." },
      { icon: <Smartphone />, title: "Social Content", desc: "Short-form content optimized for TikTok, Reels, and YouTube Shorts." },
      { icon: <Video />, title: "Event Coverage", desc: "Weddings, concerts, and events captured with cinematic precision." },
    ]
  },
  {
    id: "post", title: "Post-Production", description: "The pivotal phase where raw content undergoes transformation into its refined state.", bgColor: "bg-background",
    images: [ servicePost1, servicePost2 ],
    items:[
      { icon: <Scissors />, title: "Video Editing", desc: "Assembling footage into a seamless and compelling narrative." },
      { icon: <Palette />, title: "Color Grading", desc: "Enhancing visuals for a vibrant and professional finish." },
      { icon: <Volume2 />, title: "Audio Enhancement", desc: "Professional sound design and crystal clear audio mastering." },
    ]
  }
];

const categories =[
  { title: "Video Editing", desc: "Crafting seamless and engaging narratives with perfect pacing." },
  { title: "Video Creation", desc: "End-to-end video production from initial concept to final export." },
  { title: "Content Strategy", desc: "Developing tailored video plans designed to maximize engagement." },
  { title: "Courses", desc: "Producing high-quality educational content and e-learning modules." },
  { title: "Content Creation", desc: "Consistent, high-impact content optimized for platform algorithms." }
];

export default function Services() {
  const [openCat, setOpenCat] = useState<number | null>(null);

  return (
    <div className="w-full bg-background pt-20 overflow-hidden transition-colors duration-500">
      
      {phases.map((phase) => (
        <section key={phase.id} className={`${phase.bgColor} py-24 md:py-40 px-6 lg:px-12 transition-colors duration-500`}>
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-20">
            <div className="lg:col-span-5 h-fit lg:sticky lg:top-40">
              <h2 className="text-5xl md:text-7xl font-black tracking-tightest mb-8 text-foreground leading-none uppercase italic">{phase.title}.</h2>
              <p className="text-xl text-foreground/60 leading-relaxed font-medium mb-16">{phase.description}</p>
              <div className="relative w-full aspect-square md:aspect-[4/3] lg:aspect-square">
                <img src={phase.images[0]} className="absolute top-0 right-0 w-[80%] aspect-[4/3] object-cover rounded-[3rem] shadow-2xl" alt="phase 1" />
                <img src={phase.images[1]} className="absolute bottom-0 left-0 w-[65%] aspect-[4/3] object-cover rounded-[3rem] shadow-2xl border-8 border-background dark:border-surface" alt="phase 2" />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-12 pt-12 lg:pt-0">
              {phase.items.map((item, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex gap-6 group">
                  <div className="p-4 rounded-2xl bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white transition-all h-fit">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-black tracking-tightest mb-3 text-foreground uppercase italic">{item.title}</h3>
                    <p className="text-foreground/50 leading-relaxed font-medium text-lg">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="bg-surface py-32 px-6 lg:px-12 border-y border-black/5 dark:border-white/5">
        <div className="max-w-5xl mx-auto">
          <div className="mb-24">
            <h2 className="text-4xl md:text-7xl font-black tracking-tightest mb-6 text-foreground leading-none uppercase italic text-center">OUR EXPERTISE.</h2>
            <p className="text-center text-foreground/50 text-xl font-medium max-w-2xl mx-auto">Our creative toolbox overflows with video possibilities for every need.</p>
          </div>

          <div className="flex flex-col">
            {categories.map((cat, i) => {
              const isOpen = openCat === i;
              return (
                <div key={i} className="group flex flex-col border-b border-black/10 dark:border-white/10 py-12 cursor-pointer" onClick={() => setOpenCat(isOpen ? null : i)}>
                  <div className="flex items-center justify-between w-full">
                    <div className="relative flex items-center w-full h-24 md:h-32">
                      <span className="text-[7rem] md:text-[11rem] font-black text-foreground/[0.04] leading-none select-none transition-colors duration-500">0{i + 1}</span>
                      <span className={`absolute left-16 md:left-28 text-2xl md:text-5xl font-black tracking-tightest transition-all duration-500 uppercase italic ${isOpen ? 'text-accent' : 'text-foreground'}`}>
                        {cat.title}
                      </span>
                    </div>
                    <motion.div animate={{ rotate: isOpen ? 90 : 0 }} className="text-accent">
                      <ArrowRight className="w-10 h-10" />
                    </motion.div>
                  </div>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                        <p className="pt-8 md:pl-28 pr-4 text-foreground/60 text-xl leading-relaxed font-medium">{cat.desc}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <FAQ />
      <CTA />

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