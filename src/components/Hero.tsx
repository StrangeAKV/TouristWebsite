import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { motion } from 'framer-motion';
import { ArrowDown, Sparkle, Compass, MapPin } from '@phosphor-icons/react';
import { Button } from '@/components/ui/button';

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const orbsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 });

    // Headline animation
    tl.fromTo(
      headlineRef.current,
      { opacity: 0, y: 60, filter: "blur(20px)" },
      { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.2, ease: "power3.out" }
    )
    // Subtext animation
    .fromTo(
      subtextRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
      "-=0.6"
    )
    // CTA buttons animation
    .fromTo(
      ctaRef.current?.children || [],
      { opacity: 0, y: 30, scale: 0.9 },
      { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.15, ease: "back.out(1.7)" },
      "-=0.4"
    );

    // Floating orbs animation
    if (orbsRef.current) {
      const orbs = orbsRef.current.querySelectorAll('.floating-orb');
      orbs.forEach((orb, index) => {
        gsap.to(orb, {
          y: -25 - (index * 10),
          duration: 3 + index,
          repeat: -1,
          yoyo: true,
          ease: "power1.inOut",
          delay: index * 0.5,
        });
      });
    }

    return () => {
      tl.kill();
    };
  }, []);

  const scrollToDestinations = () => {
    const element = document.querySelector('#destinations');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Spline 3D Background */}
      <div className="absolute inset-0 z-0">
        <iframe
          src="https://my.spline.design/orb-sM5SKgJDd4M1HKkwRWAZj57f/"
          className="w-full h-full border-none"
          style={{ pointerEvents: 'none' }}
        />
        {/* Gradient overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/50 via-transparent to-background/50" />
      </div>

      {/* Floating Orbs */}
      <div ref={orbsRef} className="absolute inset-0 pointer-events-none overflow-hidden z-10">
        <div className="floating-orb absolute top-20 left-[10%] w-32 h-32 rounded-full bg-primary/10 blur-2xl" />
        <div className="floating-orb absolute top-40 right-[15%] w-40 h-40 rounded-full bg-secondary/10 blur-2xl" />
        <div className="floating-orb absolute bottom-32 left-[20%] w-24 h-24 rounded-full bg-accent/10 blur-2xl" />
        <div className="floating-orb absolute bottom-20 right-[25%] w-36 h-36 rounded-full bg-glow-blue/10 blur-2xl" />
      </div>

      {/* Content */}
      <div className="relative z-20 text-center px-4 max-w-5xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 glass-button mb-8 text-sm"
        >
          <Sparkle className="w-4 h-4 text-accent" weight="fill" />
          <span className="text-muted-foreground">AI-Powered Travel Experience</span>
        </motion.div>

        {/* Headline */}
        <h1
          ref={headlineRef}
          className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6"
          style={{ opacity: 0 }}
        >
          <span className="text-foreground">Discover Your</span>
          <br />
          <span className="gradient-text text-glow-cyan">Next Adventure</span>
        </h1>

        {/* Subtext */}
        <p
          ref={subtextRef}
          className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-12"
          style={{ opacity: 0 }}
        >
          Explore breathtaking destinations, plan unforgettable journeys, and 
          create memories that last a lifetime with our immersive travel guide.
        </p>

        {/* CTA Buttons */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            onClick={scrollToDestinations}
            className="group bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg glow-cyan pulse-glow"
          >
            <Compass className="w-5 h-5 mr-2 group-hover:rotate-45 transition-transform duration-300" weight="duotone" />
            Explore Destinations
          </Button>

          <Button
            size="lg"
            variant="outline"
            onClick={() => document.querySelector('#trip-planner')?.scrollIntoView({ behavior: 'smooth' })}
            className="group glass-button border-white/20 hover:border-primary/50 px-8 py-6 text-lg"
          >
            <MapPin className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-300" weight="duotone" />
            Plan Your Trip
          </Button>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex flex-wrap justify-center gap-8 md:gap-16 mt-16"
        >
          {[
            { value: '500+', label: 'Destinations' },
            { value: '50K+', label: 'Happy Travelers' },
            { value: '4.9', label: 'Rating' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold gradient-text">{stat.value}</div>
              <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <button
          onClick={scrollToDestinations}
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors duration-300 group"
        >
          <span className="text-sm">Scroll to explore</span>
          <ArrowDown className="w-5 h-5 animate-bounce" weight="bold" />
        </button>
      </motion.div>
    </section>
  );
};

export default Hero;
