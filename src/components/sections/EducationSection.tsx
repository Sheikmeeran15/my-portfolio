import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    school: "M.I.E.T Arts & Science College",
    grade: "CGPA: 7.39",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    school: "M.I.E.T Arts & Science College",
    grade: "CGPA: 7.96",
  },
];

export const EducationSection = () => {
  return (
    <section id="education" className="relative py-32 bg-gradient-hero">
      <div className="container max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-secondary text-sm tracking-widest mb-3">MY JOURNEY</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="text-gradient">Education</span>
          </h2>
        </motion.div>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent md:-translate-x-1/2" />

          {education.map((e, i) => (
            <motion.div
              key={e.degree}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`relative mb-12 md:w-1/2 ${
                i % 2 === 0 ? "md:pr-12" : "md:ml-auto md:pl-12"
              } pl-12 md:pl-12`}
            >
              <div
                className={`absolute top-6 w-8 h-8 rounded-full bg-gradient-primary glow-primary flex items-center justify-center ${
                  i % 2 === 0 ? "md:-right-4 left-0 md:left-auto" : "left-0 md:-left-4"
                }`}
              >
                <GraduationCap className="h-4 w-4 text-primary-foreground" />
              </div>
              <div className="glass p-6 rounded-2xl hover:glow-primary transition-all" data-cursor-hover>
                <h3 className="text-xl font-bold mb-2">{e.degree}</h3>
                <p className="text-muted-foreground mb-3">{e.school}</p>
                <span className="inline-block text-sm px-3 py-1 rounded-full bg-gradient-primary text-primary-foreground font-semibold">
                  {e.grade}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
