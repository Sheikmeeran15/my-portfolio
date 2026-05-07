import { motion } from "framer-motion";

const skills = [
  { name: "HTML / CSS", level: 95, color: "from-orange-500 to-pink-500" },
  { name: "JavaScript", level: 88, color: "from-yellow-400 to-orange-500" },
  { name: "React", level: 85, color: "from-cyan-400 to-blue-500" },
  { name: "Python", level: 90, color: "from-blue-400 to-indigo-500" },
  { name: "PHP", level: 80, color: "from-indigo-400 to-purple-500" },
  { name: "MySQL / PostgreSQL", level: 85, color: "from-blue-500 to-teal-500" },
  { name: "Flask / Django", level: 82, color: "from-emerald-400 to-cyan-500" },
  { name: "Git & GitHub", level: 88, color: "from-rose-400 to-fuchsia-500" },
];

export const SkillsSection = () => {
  return (
    <section id="skills" className="relative py-32 bg-gradient-hero">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-secondary text-sm tracking-widest mb-3">MY SKILLS</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Tech I <span className="text-gradient">work with</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {skills.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className="glass p-5 rounded-2xl"
            >
              <div className="flex justify-between mb-3">
                <span className="font-semibold">{s.name}</span>
                <span className="text-sm text-muted-foreground">{s.level}%</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${s.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: i * 0.05, ease: "easeOut" }}
                  className={`h-full bg-gradient-to-r ${s.color} rounded-full shadow-[0_0_15px_currentColor]`}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
