import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { projectsData } from "@/data/projects";

const Projects = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary/30 relative overflow-hidden">
      <Navbar />

      {/* Dynamic Background Effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background z-10" />
        <div className="absolute inset-0 noise-overlay opacity-[0.03] z-20" />
        
        {/* Cursor Glow */}
        <motion.div
          className="absolute w-[800px] h-[800px] rounded-full blur-[120px] bg-primary/10 -z-10 transition-transform duration-300 ease-out"
          style={{
            left: mousePosition.x - 400,
            top: mousePosition.y - 400,
          }}
        />
        
        {/* Static Grid Lines */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] z-0" />
      </div>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 px-6 min-h-[60vh] flex flex-col justify-center items-center z-10">
        <motion.div style={{ y, opacity }} className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", type: "spring", bounce: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold uppercase tracking-widest mb-8 backdrop-blur-md"
          >
            <Sparkles className="w-4 h-4" />
            <span>Futuristic Engineering</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/50"
          >
            Pioneering the <br className="hidden md:block" />
            <span className="text-primary inline-block relative">
              Next Era.
              <motion.span 
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.2, delay: 0.8, ease: "circOut" }}
                className="absolute -bottom-2 left-0 right-0 h-1.5 bg-primary origin-left rounded-full"
              />
            </span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed font-light"
          >
            A curated collection of our most ambitious architectures, intelligent systems, and scalable digital solutions.
          </motion.p>
        </motion.div>
      </section>

      {/* Projects Showcase */}
      <section className="relative py-20 px-6 z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            {projectsData.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

// Highly Designed Card Component
const ProjectCard = ({ project, index }: { project: any, index: number }) => {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: "-100px" });
  const navigate = useNavigate();

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      className="group relative"
    >
      {/* Outer Glow Effect */}
      <div 
        className="absolute -inset-0.5 bg-gradient-to-br from-primary/30 to-transparent rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition duration-700 pointer-events-none" 
        style={{ backgroundImage: `linear-gradient(to bottom right, ${project.glow}, transparent)` }} 
      />
      
      <div className="relative h-full bg-card/20 backdrop-blur-2xl border border-border/40 rounded-3xl overflow-hidden flex flex-col transition-all duration-500 hover:border-border/80 group-hover:shadow-[0_0_40px_rgba(0,0,0,0.3)]">
        
        {/* Top Image Section */}
        <div className="relative h-64 md:h-72 overflow-hidden bg-muted/20">
          {/* Parallax / Scale Image */}
          <motion.div 
            className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-out group-hover:scale-110"
            style={{ backgroundImage: `url(${project.image})` }}
          />
          
          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-card/20 to-transparent" />
          
          {/* Floating Category Badge */}
          <div className="absolute top-6 left-6 flex items-center gap-2">
            <div className={`p-2 rounded-lg bg-background/80 backdrop-blur-md border border-white/10 shadow-lg text-primary`}>
              {project.icon}
            </div>
            <span className="px-3 py-1.5 rounded-lg border border-white/10 bg-background/80 backdrop-blur-md text-[10px] uppercase tracking-widest font-bold text-foreground shadow-lg">
              {project.category}
            </span>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-8 lg:p-10 flex flex-col flex-grow relative z-10 -mt-10">
          
          <h3 className="text-3xl font-extrabold tracking-tight mb-4 group-hover:text-primary transition-colors duration-300 drop-shadow-md">
            {project.title}
          </h3>
          
          <p className="text-muted-foreground text-[15px] leading-relaxed mb-8 flex-grow">
            {project.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-10">
            {project.tags.map((tag: string, i: number) => (
              <motion.span 
                key={tag} 
                initial={{ opacity: 0, x: -10 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                transition={{ duration: 0.5, delay: 0.4 + (i * 0.1) }}
                className="text-xs font-semibold text-foreground/80 bg-secondary/80 backdrop-blur-sm px-3 py-1.5 rounded-md border border-white/5 shadow-sm"
              >
                {tag}
              </motion.span>
            ))}
          </div>

          {/* Masterfully Designed Explore Button */}
          <div className="mt-auto">
            <motion.button 
              onClick={() => navigate(`/projects/${project.id}`)}
              className="relative inline-flex h-12 w-full sm:w-auto items-center justify-center overflow-hidden rounded-xl bg-primary px-8 font-medium text-primary-foreground transition-all duration-300 hover:scale-[1.02] active:scale-95 group/btn"
              whileHover={{
                boxShadow: `0 0 20px ${project.glow}`
              }}
            >
              {/* Shine sweep effect */}
              <span className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-12deg)_translateX(-150%)] group-hover/btn:duration-1000 group-hover/btn:[transform:skew(-12deg)_translateX(150%)]">
                <span className="relative h-full w-8 bg-white/20" />
              </span>
              
              <span className="relative flex items-center gap-2 text-sm uppercase tracking-wider font-bold">
                Explore Project
                <motion.div
                  className="bg-background/20 rounded-full p-1 ml-1"
                  initial={{ x: 0 }}
                  whileHover={{ x: 4 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <ArrowRight className="w-4 h-4" />
                </motion.div>
              </span>
            </motion.button>
          </div>

        </div>

      </div>
    </motion.div>
  );
};

export default Projects;