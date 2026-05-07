import { motion } from "framer-motion";
import { Brain, Lightbulb, Users, Zap } from "lucide-react";

const traits = [
  { icon: Brain, title: "MCA Graduate", desc: "Master's in Computer Applications" },
  { icon: Lightbulb, title: "Problem Solver", desc: "Strong analytical thinking" },
  { icon: Zap, title: "Quick Learner", desc: "Adapt to new tech rapidly" },
  { icon: Users, title: "Team Player", desc: "Collaborate & deliver results" },
];

export const AboutSection = () => {
  return (
    <section id="about" className="relative py-32">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-secondary text-sm tracking-widest mb-3">ABOUT ME</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Get to <span className="text-gradient">know me</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-5 text-lg text-muted-foreground"
          >
            <p>
              I'm a passionate <span className="text-foreground font-semibold">Full Stack Web Developer</span> and
              MCA graduate who loves turning ideas into beautiful, functional digital experiences.
            </p>
            <p>
              With strong problem-solving abilities and a curiosity-driven mindset, I quickly adapt to new
              technologies and frameworks. I enjoy working independently and thrive in collaborative team
              environments.
            </p>
            <p>
              My goal is to write clean, scalable code that solves real-world problems while delivering
              delightful user experiences.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {traits.map((t, i) => (
              <motion.div
                key={t.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -8, rotateY: 5, rotateX: 5 }}
                className="glass p-6 rounded-2xl hover:glow-primary transition-all duration-300 perspective-1000"
                data-cursor-hover
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center mb-4 glow-primary">
                  <t.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="font-semibold mb-1">{t.title}</h3>
                <p className="text-sm text-muted-foreground">{t.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
