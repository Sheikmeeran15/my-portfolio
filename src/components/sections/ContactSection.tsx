import { motion } from "framer-motion";
import { Linkedin, Mail, Phone } from "lucide-react";

const contacts = [
  {
    icon: Phone,
    label: "Phone",
    value: "+91 6381096049",
    href: "tel:+916381096049",
  },
  {
    icon: Mail,
    label: "Email",
    value: "sheikmeeran005@gmail.com",
    href: "mailto:sheikmeeran005@gmail.com",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Sheik Meeran P K",
    href: "https://www.linkedin.com/in/sheik-meeran-p-k-b16560329/",
  },
];

export const ContactSection = () => {
  return (
    <section id="contact" className="relative py-32">
      <div className="container max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-secondary text-sm tracking-widest mb-3">GET IN TOUCH</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Let's <span className="text-gradient">build something</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Have a project in mind or just want to say hi? My inbox is always open.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {contacts.map((c, i) => (
            <motion.a
              key={c.label}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="glass p-6 rounded-2xl text-center hover:glow-primary transition-all group"
              data-cursor-hover
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-primary mx-auto flex items-center justify-center mb-4 glow-primary group-hover:scale-110 transition-transform">
                <c.icon className="h-6 w-6 text-primary-foreground" />
              </div>
              <p className="text-sm text-muted-foreground mb-1">{c.label}</p>
              <p className="font-semibold break-words">{c.value}</p>
            </motion.a>
          ))}
        </div>

        <footer className="mt-24 text-center text-sm text-muted-foreground border-t border-border pt-8">
          © {new Date().getFullYear()} Sheik Meeran. Crafted with passion & code.
        </footer>
      </div>
    </section>
  );
};
