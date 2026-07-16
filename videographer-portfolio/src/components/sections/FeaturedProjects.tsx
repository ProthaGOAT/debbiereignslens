import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

import project1 from '../../assets/images/project-1.jpg';
import project2 from '../../assets/images/project-2.jpg';
import project3 from '../../assets/images/project-3.jpg';
import project4 from '../../assets/images/project-4.jpg';

// Paste your Cloudinary video URLs in the 'video' fields below
const projects =[
  { id: 1, title: 'Brand Story', category: 'Commercial', image: project1, video: "https://res.cloudinary.com/duzw6z9cv/video/upload/v1778503537/WhatsApp_Video_2026-05-11_at_1.43.48_PM_qecbkx.mp4" },
  { id: 2, title: 'Wedding Highlights', category: 'Event', image: project2, video: "https://res.cloudinary.com/duzw6z9cv/video/upload/v1775765538/WhatsApp_Video_2026-04-09_at_21.07.41_d4q9jv.mp4" },
  { id: 3, title: 'Fashion Showcase', category: 'Creative', image: project3, video: "https://res.cloudinary.com/duzw6z9cv/video/upload/v1775764110/WhatsApp_Video_2026-04-09_at_20.44.13_vmcklb.mp4" },
  { id: 4, title: 'Birthday Celebration', category: 'Lifestyle', image: project4, video: "https://res.cloudinary.com/duzw6z9cv/video/upload/v1775837257/WhatsApp_Video_2026-04-10_at_17.05.29_kkankp.mp4" },
];

function ProjectCard({ project }: { project: typeof projects[0] }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="relative flex-shrink-0 w-[85vw] md:w-[450px] aspect-[4/5] rounded-[3rem] overflow-hidden bg-surface group cursor-pointer border border-black/5 dark:border-white/5"
      onMouseEnter={() => { setIsHovered(true); videoRef.current?.play(); }}
      onMouseLeave={() => { setIsHovered(false); videoRef.current?.pause(); if(videoRef.current) videoRef.current.currentTime = 0; }}
    >
      {/* Cloudinary video is automatically pulled here */}
      <video 
        ref={videoRef} 
        src={project.video} 
        
        loop 
        playsInline 
        className="absolute inset-0 h-full w-full object-cover" 
      />
      
      <img src={project.image} alt={project.title} className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${isHovered ? 'opacity-0' : 'opacity-100'}`} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
      <div className="absolute bottom-10 left-10 text-white z-20">
        <h3 className="text-3xl font-black tracking-tighter">{project.title}</h3>
        <p className="text-sm font-bold opacity-80 uppercase tracking-[0.2em] mt-1 text-accent">{project.category}</p>
      </div>
    </div>
  );
}

export default function FeaturedProjects() {
  return (
    <section className="py-24 bg-background transition-colors duration-500 overflow-hidden">
      <div className="px-6 md:px-12 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="text-4xl md:text-6xl font-black tracking-tightest leading-[0.9] text-foreground">
          My Handpicked <br /> Featured Portfolio
        </motion.h2>
        <Link to="/projects" className="px-10 py-4 bg-accent text-white rounded-full font-bold text-sm hover:scale-105 transition-transform shrink-0 shadow-lg shadow-accent/20">
          See All Projects
        </Link>
      </div>
      <div className="flex gap-8 overflow-x-auto px-6 md:px-12 no-scrollbar pb-10">
        {projects.map(p => <ProjectCard key={p.id} project={p} />)}
      </div>
    </section>
  );
}