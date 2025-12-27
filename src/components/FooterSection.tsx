import { motion } from "framer-motion";

const FooterSection = () => {
  return (
    <footer className="relative py-32 md:py-48 px-6">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-5xl mx-auto text-center relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="text-xs font-medium tracking-[0.3em] text-muted-foreground uppercase block mb-8">
            This is an experiment
          </span>

          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-8 leading-tight">
            A visual exploration of
            <br />
            <span className="text-gradient glow-text">
              modern web development
            </span>
          </h2>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-16">
            This project is an experimental portfolio concept, showcasing the
            possibilities of creative frontend development and interactive
            design.
          </p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="glass inline-block px-8 py-6 rounded-2xl mb-16"
          >
            <p className="text-sm text-muted-foreground mb-2">Built by</p>
            <p className="text-2xl md:text-3xl font-semibold text-gradient">
              MoRamez
            </p>
          </motion.div>
        </motion.div>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-border to-transparent mb-12" />

        {/* Footer links */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="text-2xl font-bold text-gradient">AURA</div>

          <div className="flex items-center gap-8">
            {["GitHub", "Twitter", "LinkedIn", "Dribbble"].map((link) => (
              <motion.a
                key={link}
                href="#"
                whileHover={{ y: -2, color: "hsl(185 100% 50%)" }}
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                {link}
              </motion.a>
            ))}
          </div>

          <p className="text-sm text-muted-foreground">
            © 2024 — All rights reserved
          </p>
        </motion.div>
      </div>

      {/* Bottom glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
    </footer>
  );
};

export default FooterSection;
