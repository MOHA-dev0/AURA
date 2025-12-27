import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const concepts = [
  {
    title: 'Motion',
    description: 'Fluid animations that breathe life into every interaction.',
    accent: 'from-primary to-primary/50',
  },
  {
    title: 'Interaction',
    description: 'Intuitive experiences that respond to user intent.',
    accent: 'from-secondary to-secondary/50',
  },
  {
    title: 'Performance',
    description: 'Blazing fast experiences optimized for every device.',
    accent: 'from-glow-tertiary to-glow-tertiary/50',
  },
  {
    title: 'Storytelling',
    description: 'Visual narratives that captivate and engage.',
    accent: 'from-primary via-secondary to-glow-tertiary',
  },
];

const ScrollSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section ref={containerRef} className="relative min-h-[400vh]">
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        {concepts.map((concept, index) => {
          const start = index / concepts.length;
          const end = (index + 1) / concepts.length;

          return (
            <ConceptCard
              key={concept.title}
              concept={concept}
              scrollProgress={scrollYProgress}
              start={start}
              end={end}
            />
          );
        })}
      </div>
    </section>
  );
};

interface ConceptCardProps {
  concept: typeof concepts[0];
  scrollProgress: any;
  start: number;
  end: number;
}

const ConceptCard = ({ concept, scrollProgress, start, end }: ConceptCardProps) => {
  const opacity = useTransform(
    scrollProgress,
    [start, start + 0.05, end - 0.05, end],
    [0, 1, 1, 0]
  );

  const y = useTransform(
    scrollProgress,
    [start, start + 0.05, end - 0.05, end],
    [100, 0, 0, -100]
  );

  const scale = useTransform(
    scrollProgress,
    [start, start + 0.05, end - 0.05, end],
    [0.8, 1, 1, 0.8]
  );

  return (
    <motion.div
      style={{ opacity, y, scale }}
      className="absolute text-center px-6 max-w-3xl"
    >
      <motion.div
        className={`inline-block mb-6 px-4 py-1 rounded-full bg-gradient-to-r ${concept.accent} bg-opacity-20`}
      >
        <span className="text-xs font-medium tracking-widest uppercase text-foreground/80">
          0{concepts.indexOf(concept) + 1}
        </span>
      </motion.div>

      <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight">
        <span className="text-gradient">{concept.title}</span>
      </h2>

      <p className="text-xl md:text-2xl text-muted-foreground max-w-xl mx-auto">
        {concept.description}
      </p>

      {/* Decorative line */}
      <div className={`mt-12 mx-auto w-24 h-px bg-gradient-to-r ${concept.accent}`} />
    </motion.div>
  );
};

export default ScrollSection;
