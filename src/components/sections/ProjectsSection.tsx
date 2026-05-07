import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Hostel Management System",
    description:
      "A comprehensive web-based system for managing student registration, room allocation, and fee management with an intuitive admin dashboard.",
    tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    gradient: "from-purple-600 via-pink-500 to-orange-400",
    emoji: "🏠",
  },
  {
    title: "College Administration Chatbot",
    description:
      "An intelligent chatbot that handles college-related queries about admissions, departments, schedules and more — built with Python and Flask.",
    tech: ["Python", "Flask", "MySQL"],
    gradient: "from-cyan-500 via-blue-500 to-purple-600",
    emoji: "🤖",
  },
];

const TiltCard = ({ children }: { children: React.ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const onMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const x = ((e.clientX - r.left) / r.width - 0.5) * 20;
    const y = ((e.clientY - r.top) / r.height - 0.5) * -20;
    setTilt({ x, y });
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      className="perspective-1000 h-full"
    >
      <div
        className="h-full transition-transform duration-200 ease-out will-change-transform"
        style={{ transform: `rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)` }}
      >
        {children}
      </div>
    </div>
  );
};

export const ProjectsSection = () => {
  return (
    <section id="projects" className="relative py-32">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-secondary text-sm tracking-widest mb-3">MY WORK</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Featured <span className="text-gradient">Projects</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <TiltCard>
                <div className="group relative glass rounded-3xl overflow-hidden h-full hover:glow-primary transition-all duration-500" data-cursor-hover>
                  <div className={`relative h-48 bg-gradient-to-br ${p.gradient} flex items-center justify-center overflow-hidden`}>
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.3),transparent_50%)]" />
                    <span className="text-7xl drop-shadow-lg group-hover:scale-110 transition-transform duration-500">
                      {p.emoji}
                    </span>
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-background/70 backdrop-blur-sm flex items-center justify-center gap-4 transition-opacity duration-300">
                      <button className="glass p-3 rounded-full hover:scale-110 transition-transform">
                        <ExternalLink className="h-5 w-5" />
                      </button>
                      <button className="glass p-3 rounded-full hover:scale-110 transition-transform">
                        <Github className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                  <div className="p-6 space-y-4">
                    <h3 className="text-2xl font-bold group-hover:text-gradient transition-all">
                      {p.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">{p.description}</p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {p.tech.map((t) => (
                        <span
                          key={t}
                          className="text-xs px-3 py-1 rounded-full glass border border-primary/30"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
