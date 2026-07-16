import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const categories = ['All', 'Commercials', 'Corporate', 'Documentary', 'Lifestyle'];

// ADDED: The videoUrl property so you can easily paste your Cloudinary links
const allProjects = [
  { 
    id: 1, 
    title: 'Project One', 
    category: 'Commercials', 
    image: 'https://res.cloudinary.com/duzw6z9cv/image/upload/v1784233369/istockphoto-1268337601-612x612_fx1era.jpg',
    videoUrl: 'YOUR_CLOUDINARY_PROJECT_1_VIDEO_URL' 
  },
  { 
    id: 2, 
    title: 'Project Two', 
    category: 'Corporate', 
    image: 'https://res.cloudinary.com/duzw6z9cv/image/upload/v1784233369/istockphoto-1268337601-612x612_fx1era.jpg',
    videoUrl: 'YOUR_CLOUDINARY_PROJECT_2_VIDEO_URL' 
  },
  { 
    id: 3, 
    title: 'Project Three', 
    category: 'Documentary', 
    image: 'https://res.cloudinary.com/duzw6z9cv/image/upload/v1784233369/istockphoto-1268337601-612x612_fx1era.jpg',
    videoUrl: 'YOUR_CLOUDINARY_PROJECT_3_VIDEO_URL' 
  },
  { 
    id: 4, 
    title: 'Project Four', 
    category: 'Lifestyle', 
    image: 'https://res.cloudinary.com/duzw6z9cv/image/upload/v1784233369/istockphoto-1268337601-612x612_fx1era.jpg',
    videoUrl: 'YOUR_CLOUDINARY_PROJECT_4_VIDEO_URL' 
  },
];

// HELPER COMPONENT: This keeps the hover magic isolated to each individual video, using YOUR exact styling
const ProjectCard = ({ project }: { project: any }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseEnter = () => {
    if (videoRef.current && project.videoUrl && project.videoUrl !== 'YOUR_CLOUDINARY_PROJECT_1_VIDEO_URL') {
      videoRef.current.play().catch(() => {
        // Silently handles the error if the browser blocks autoplay before interaction
      });
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0; // Rewinds the video to the start
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="aspect-video rounded-[2.5rem] overflow-hidden bg-gray-100 relative group cursor-pointer"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Video Element - uses your image as the poster until the video plays */}
      <video
        ref={videoRef}
        src={project.videoUrl}
        muted
        loop
        playsInline
        poster={project.image}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      
      {/* Your original dark overlay on hover */}
      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
        <span className="text-white font-black text-2xl tracking-tighter uppercase italic">Play Video</span>
      </div>
    </motion.div>
  );
};

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const filtered = filter === 'All' ? allProjects : allProjects.filter(p => p.category === filter);

  return (
    <div className="px-6 md:px-12 py-12 max-w-7xl mx-auto">
      {/* Your original massive title */}
      <h1 className="text-6xl md:text-8xl font-black tracking-tightest mb-12">Projects</h1>
      
      {/* Your original filter buttons */}
      <div className="flex flex-wrap gap-4 mb-16">
        {categories.map(c => (
          <button 
            key={c}
            onClick={() => setFilter(c)}
            className={`px-6 py-2 rounded-full font-bold text-sm transition-all ${filter === c ? 'bg-accent text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Your original animated grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <AnimatePresence mode='popLayout'>
          {filtered.map(p => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}