import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Hero3D } from "@/components/Hero3D";

export const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-gradient-hero">
      <div className="absolute inset-0 z-0">
        <Hero3D />
      </div>

      <div className="container relative z-10 grid md:grid-cols-2 gap-8 items-center pt-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <div className="inline-block glass px-4 py-2 rounded-full text-sm">
            <span className="inline-block w-2 h-2 rounded-full bg-secondary mr-2 animate-pulse" />
            Available for opportunities
          </div>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Hi, I'm <span className="text-gradient">Sheik Meeran</span>
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold text-muted-foreground">
            Full Stack Web Developer
          </h2>
          <p className="text-lg text-muted-foreground max-w-lg">
            Building modern web applications with clean and scalable code.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button
              asChild
              size="lg"
              className="bg-gradient-primary hover:opacity-90 text-primary-foreground glow-primary border-0"
            >
              <a href="#projects">View My Work</a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="glass border-primary/30 hover:border-primary"
            >
              <a href="#contact">Get In Touch</a>
            </Button>
          </div>
          <div className="flex gap-4 pt-4">
            <a
              href="https://www.linkedin.com/in/sheik-meeran-p-k-b16560329/"
              target="_blank"
              rel="noreferrer"
              className="glass p-3 rounded-full hover:glow-primary transition-all hover:-translate-y-1"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="mailto:sheikmeeran005@gmail.com"
              className="glass p-3 rounded-full hover:glow-primary transition-all hover:-translate-y-1"
            >
              <Mail className="h-5 w-5" />
            </a>
            <a
              href="#"
              className="glass p-3 rounded-full hover:glow-primary transition-all hover:-translate-y-1"
            >
              <Github className="h-5 w-5" />
            </a>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-float text-muted-foreground hover:text-primary transition-colors"
      >
        <ArrowDown className="h-6 w-6" />
      </a>
    </section>
  );
};
