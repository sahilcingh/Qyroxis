import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, Calendar, User, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { projectsData } from "@/data/projects";

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projectsData.find((p) => p.id === Number(id));

  if (!project) {
    return (
      <main className="min-h-screen bg-background text-foreground flex flex-col justify-center items-center">
        <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
        <button onClick={() => navigate("/projects")} className="text-primary hover:underline flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Back to Projects
        </button>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary/30 relative overflow-hidden">
      <Navbar />

      {/* Dynamic Background Effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background z-10" />
        <div className="absolute inset-0 noise-overlay opacity-[0.03] z-20" />
      </div>

      <div className="relative z-10 pt-32 pb-20 px-6 max-w-5xl mx-auto">
        
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <Link to="/projects" className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary transition-colors group">
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            Back to All Projects
          </Link>
        </motion.div>

        {/* Header Section */}
        <div className="mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-6"
          >
            <div className={`p-2.5 rounded-xl bg-gradient-to-br ${project.color} border border-white/5`}>
              {project.icon}
            </div>
            <span className="text-sm font-bold tracking-widest uppercase text-primary">
              {project.category}
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl font-black tracking-tight mb-8"
          >
            {project.title}
          </motion.h1>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap gap-6 text-sm text-muted-foreground"
          >
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-primary" />
              <span>2024 Release</span>
            </div>
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-primary" />
              <span>Qyroxis Engineering Team</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>Successfully Delivered</span>
            </div>
          </motion.div>
        </div>

        {/* Hero Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative w-full h-[40vh] md:h-[60vh] rounded-3xl overflow-hidden mb-16 shadow-2xl border border-border/50"
        >
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${project.image})` }} />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
        </motion.div>

        {/* Content Details */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl font-bold mb-6">Project Overview</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-12">
                {project.fullDescription || project.description}
              </p>
              
              {project.challenge && (
                <>
                  <h2 className="text-2xl font-bold mb-6">The Challenge</h2>
                  <p className="text-lg text-muted-foreground leading-relaxed mb-12">
                    {project.challenge}
                  </p>
                </>
              )}

              {project.solution && (
                <>
                  <h2 className="text-2xl font-bold mb-6">Our Solution</h2>
                  <p className="text-lg text-muted-foreground leading-relaxed mb-12">
                    {project.solution}
                  </p>
                </>
              )}

              {project.impact && (
                <>
                  <h2 className="text-2xl font-bold mb-6">The Impact</h2>
                  <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                    {project.impact}
                  </p>
                </>
              )}
            </motion.div>
          </div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="p-8 rounded-2xl bg-card/30 border border-border/50 backdrop-blur-md">
              <h3 className="text-lg font-bold mb-6">Technologies Used</h3>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag: string) => (
                  <span key={tag} className="text-sm font-medium bg-secondary/80 px-3 py-1.5 rounded-lg border border-white/5">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-8 rounded-2xl bg-primary/5 border border-primary/20 backdrop-blur-md text-center">
              <h3 className="text-xl font-bold mb-4">Ready for the Future?</h3>
              <p className="text-sm text-muted-foreground mb-6">Let's build something extraordinary together.</p>
              <Link to="/#contact" className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-primary px-6 font-semibold text-primary-foreground transition-all hover:scale-105 hover:shadow-lg hover:shadow-primary/20">
                Start a Project
              </Link>
            </div>
          </motion.div>

        </div>
      </div>

      <Footer />
    </main>
  );
};

export default ProjectDetails;