import { useEffect, useState, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { Globe, Compass } from '@phosphor-icons/react';

interface PreloaderProps {
  onComplete: () => void;
}

const Preloader = ({ onComplete }: PreloaderProps) => {
  const [progress, setProgress] = useState(0);
  const preloaderRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();

    // Initial animations
    tl.fromTo(
      logoRef.current,
      { scale: 0, opacity: 0, rotate: -180 },
      { scale: 1, opacity: 1, rotate: 0, duration: 1, ease: "back.out(1.7)" }
    )
    .fromTo(
      textRef.current,
      { opacity: 0, y: 30, filter: "blur(10px)" },
      { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.8, ease: "power3.out" },
      "-=0.5"
    );

    // Progress bar animation
    gsap.to(progressBarRef.current, {
      width: "100%",
      duration: 2.5,
      ease: "power2.out",
      onUpdate: function() {
        setProgress(Math.round(this.progress() * 100));
      },
      onComplete: () => {
        // Exit animation
        const exitTl = gsap.timeline({
          onComplete: onComplete
        });

        exitTl
          .to(progressBarRef.current, {
            opacity: 0,
            duration: 0.3
          })
          .to(logoRef.current, {
            scale: 1.2,
            opacity: 0,
            duration: 0.5,
            ease: "power2.in"
          }, "-=0.2")
          .to(textRef.current, {
            opacity: 0,
            y: -20,
            duration: 0.3
          }, "-=0.4")
          .to(preloaderRef.current, {
            opacity: 0,
            scale: 0.95,
            filter: "blur(10px)",
            duration: 0.8,
            ease: "power2.inOut"
          }, "-=0.2");
      }
    });

    // Floating animation for icon
    gsap.to(logoRef.current, {
      y: -10,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut"
    });

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div
      ref={preloaderRef}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center gradient-bg"
    >
      {/* Background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="orb w-96 h-96 -top-48 -left-48 opacity-20" />
        <div className="orb w-80 h-80 -bottom-40 -right-40 opacity-20" style={{ background: 'linear-gradient(135deg, hsl(315 90% 60%), hsl(265 80% 55%))' }} />
      </div>

      {/* Logo */}
      <div ref={logoRef} className="relative mb-8">
        <div className="relative">
          <Globe className="w-24 h-24 text-primary animate-rotate-slow" weight="duotone" />
          <Compass className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 text-accent" weight="fill" />
        </div>
        <div className="absolute inset-0 blur-2xl bg-primary/30 rounded-full" />
      </div>

      {/* Text */}
      <div ref={textRef} className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-2">
          Voyager
        </h1>
        <p className="text-muted-foreground text-lg">
          Explore the World
        </p>
      </div>

      {/* Progress container */}
      <div className="w-64 md:w-80">
        {/* Progress bar background */}
        <div className="h-1 bg-muted rounded-full overflow-hidden mb-4">
          <div
            ref={progressBarRef}
            className="h-full w-0 rounded-full"
            style={{ background: 'var(--gradient-primary)' }}
          />
        </div>

        {/* Progress percentage */}
        <div className="flex justify-between items-center text-sm">
          <span className="text-muted-foreground">Loading experience...</span>
          <span className="text-primary font-mono font-bold">{progress}%</span>
        </div>
      </div>
    </div>
  );
};

export default Preloader;
