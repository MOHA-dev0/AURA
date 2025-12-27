import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const technologies = [
  { name: 'React', category: 'Framework' },
  { name: 'TypeScript', category: 'Language' },
  { name: 'Three.js', category: '3D Graphics' },
  { name: 'Framer Motion', category: 'Animation' },
  { name: 'Tailwind CSS', category: 'Styling' },
  { name: 'Next.js', category: 'Framework' },
  { name: 'WebGL', category: 'Graphics' },
  { name: 'GSAP', category: 'Animation' },
];

const TechnologySection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="relative py-32 md:py-48 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-xs font-medium tracking-[0.3em] text-muted-foreground uppercase block mb-4">
            Tech Stack
          </span>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
            Tools of the <span className="text-gradient">Trade</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {technologies.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.05, 
                borderColor: 'hsl(185 100% 50% / 0.5)',
              }}
              className="group relative p-6 md:p-8 rounded-2xl border border-border/50 bg-card/30 backdrop-blur-sm transition-all duration-300 cursor-pointer"
            >
              {/* Glow effect on hover */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative">
                <span className="text-[10px] font-medium tracking-widest text-muted-foreground uppercase">
                  {tech.category}
                </span>
                <h3 className="text-xl md:text-2xl font-semibold mt-2 group-hover:text-primary transition-colors duration-300">
                  {tech.name}
                </h3>
              </div>

              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-8 h-8 overflow-hidden rounded-tr-2xl">
                <div className="absolute top-0 right-0 w-16 h-px bg-gradient-to-l from-primary/50 to-transparent transform rotate-45 translate-x-4 -translate-y-2" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechnologySection;
