import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { motion } from 'framer-motion';
import { 
  Mountains, 
  Palette, 
  ForkKnife, 
  Leaf, 
  ArrowRight,
  Camera,
  Sailboat
} from '@phosphor-icons/react';

const experiences = [
  {
    id: 1,
    title: 'Adventure',
    description: 'Thrilling expeditions, mountain treks, and adrenaline-pumping activities for the brave.',
    icon: Mountains,
    color: 'primary',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&auto=format&fit=crop&q=80',
  },
  {
    id: 2,
    title: 'Culture',
    description: 'Immerse yourself in local traditions, ancient history, and artistic masterpieces.',
    icon: Palette,
    color: 'secondary',
    image: 'https://images.unsplash.com/photo-1533669955142-6a73332af4db?w=400&auto=format&fit=crop&q=80',
  },
  {
    id: 3,
    title: 'Food & Wine',
    description: 'Savor exquisite cuisines, wine tastings, and culinary journeys around the world.',
    icon: ForkKnife,
    color: 'accent',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&auto=format&fit=crop&q=80',
  },
  {
    id: 4,
    title: 'Nature',
    description: 'Connect with pristine landscapes, wildlife safaris, and eco-friendly adventures.',
    icon: Leaf,
    color: 'primary',
    image: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400&auto=format&fit=crop&q=80',
  },
  {
    id: 5,
    title: 'Photography',
    description: 'Capture stunning moments at the most photogenic destinations on Earth.',
    icon: Camera,
    color: 'secondary',
    image: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?w=400&auto=format&fit=crop&q=80',
  },
  {
    id: 6,
    title: 'Cruises',
    description: 'Luxury voyages across oceans, rivers, and exotic archipelagos.',
    icon: Sailboat,
    color: 'accent',
    image: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?w=400&auto=format&fit=crop&q=80',
  },
];

const getColorClasses = (color: string) => {
  switch (color) {
    case 'primary':
      return {
        bg: 'bg-primary/10',
        border: 'border-primary/30 hover:border-primary',
        text: 'text-primary',
        glow: 'group-hover:glow-cyan',
      };
    case 'secondary':
      return {
        bg: 'bg-secondary/10',
        border: 'border-secondary/30 hover:border-secondary',
        text: 'text-secondary',
        glow: 'group-hover:glow-violet',
      };
    case 'accent':
      return {
        bg: 'bg-accent/10',
        border: 'border-accent/30 hover:border-accent',
        text: 'text-accent',
        glow: 'group-hover:glow-magenta',
      };
    default:
      return {
        bg: 'bg-primary/10',
        border: 'border-primary/30 hover:border-primary',
        text: 'text-primary',
        glow: 'group-hover:glow-cyan',
      };
  }
};

const Experiences = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Heading animation
    gsap.fromTo(
      headingRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );

    // Cards stagger animation
    if (cardsRef.current) {
      const cards = cardsRef.current.querySelectorAll('.experience-card');
      gsap.fromTo(
        cards,
        { opacity: 0, scale: 0.9, y: 40 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section
      id="experiences"
      ref={sectionRef}
      className="section-padding gradient-radial-bg relative overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="orb w-[500px] h-[500px] top-0 left-1/4 opacity-10" />
        <div className="orb w-[400px] h-[400px] bottom-0 right-1/4 opacity-10" style={{ background: 'linear-gradient(135deg, hsl(265 80% 55%), hsl(185 100% 50%))' }} />
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div ref={headingRef} className="text-center mb-16">
          <span className="inline-flex items-center gap-2 text-primary text-sm font-medium mb-4">
            <Mountains className="w-4 h-4" weight="fill" />
            CURATED EXPERIENCES
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-foreground">Travel Your </span>
            <span className="gradient-text-accent">Way</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From heart-pounding adventures to tranquil retreats, find experiences 
            that match your travel style.
          </p>
        </div>

        {/* Experience Cards Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {experiences.map((experience) => {
            const colors = getColorClasses(experience.color);
            
            return (
              <motion.div
                key={experience.id}
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className={`experience-card group relative glass-card cursor-pointer overflow-hidden border transition-all duration-500 ${colors.border} ${colors.glow}`}
              >
                {/* Background image overlay */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500">
                  <img
                    src={experience.image}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-2xl ${colors.bg} flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110`}>
                    <experience.icon className={`w-7 h-7 ${colors.text}`} weight="duotone" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                    {experience.title}
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground text-sm mb-6">
                    {experience.description}
                  </p>

                  {/* CTA Link */}
                  <div className="flex items-center gap-2 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span>Explore {experience.title}</span>
                    <ArrowRight className="w-4 h-4 transform transition-transform duration-300 group-hover:translate-x-1" weight="bold" />
                  </div>
                </div>

                {/* Hover gradient overlay */}
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl`} style={{ background: 'var(--gradient-primary)' }} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experiences;
