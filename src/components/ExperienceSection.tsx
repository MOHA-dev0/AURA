import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const experiences = [
  {
    number: '01',
    title: 'Design Systems',
    description: 'Building scalable component libraries that maintain visual consistency across products.',
  },
  {
    number: '02',
    title: 'Web Animations',
    description: 'Creating immersive motion experiences that guide users through digital spaces.',
  },
  {
    number: '03',
    title: '3D Experiences',
    description: 'Pushing the boundaries of web technology with interactive 3D environments.',
  },
];

const ExperienceSection = () => {
  return (
    <section className="relative py-32 md:py-48">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <span className="text-xs font-medium tracking-[0.3em] text-muted-foreground uppercase block mb-4">
            Expertise
          </span>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
            Areas of <span className="text-gradient">Focus</span>
          </h2>
        </motion.div>

        <div className="space-y-32">
          {experiences.map((exp, index) => (
            <ExperienceCard key={exp.number} experience={exp} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

interface ExperienceCardProps {
  experience: typeof experiences[0];
  index: number;
}

const ExperienceCard = ({ experience, index }: ExperienceCardProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const x = useTransform(
    scrollYProgress,
    [0, 1],
    [index % 2 === 0 ? -100 : 100, index % 2 === 0 ? 100 : -100]
  );

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <motion.div
      ref={ref}
      style={{ opacity }}
      className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-8 md:gap-16`}
    >
      <motion.div
        style={{ x }}
        className="flex-1 text-center md:text-left"
      >
        <span className="text-8xl md:text-9xl font-bold text-gradient opacity-20">
          {experience.number}
        </span>
      </motion.div>

      <div className={`flex-1 ${index % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-bold mb-4"
        >
          {experience.title}
        </motion.h3>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="text-lg text-muted-foreground max-w-md"
        >
          {experience.description}
        </motion.p>
      </div>
    </motion.div>
  );
};

export default ExperienceSection;
