import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { Globe, Heart, ArrowUp } from '@phosphor-icons/react';

const footerLinks = {
  destinations: [
    'Europe',
    'Asia',
    'Americas',
    'Africa',
    'Oceania',
  ],
  company: [
    'About Us',
    'Careers',
    'Press',
    'Blog',
    'Partners',
  ],
  support: [
    'Help Center',
    'Safety Info',
    'Cancellation',
    'Travel Insurance',
    'FAQs',
  ],
  legal: [
    'Privacy Policy',
    'Terms of Service',
    'Cookie Policy',
    'Accessibility',
  ],
};

const Footer = () => {
  const footerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Footer content animation
    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current.children,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }

    // Floating particles
    const particles = footerRef.current?.querySelectorAll('.footer-particle');
    particles?.forEach((particle, index) => {
      gsap.to(particle, {
        y: -15 - (index * 5),
        x: (index % 2 === 0 ? 10 : -10),
        duration: 3 + index,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
        delay: index * 0.5,
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden bg-card border-t border-white/5"
    >
      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="footer-particle absolute top-20 left-[10%] w-2 h-2 rounded-full bg-primary/30 blur-sm" />
        <div className="footer-particle absolute top-40 left-[30%] w-3 h-3 rounded-full bg-secondary/30 blur-sm" />
        <div className="footer-particle absolute top-32 right-[20%] w-2 h-2 rounded-full bg-accent/30 blur-sm" />
        <div className="footer-particle absolute top-16 right-[40%] w-4 h-4 rounded-full bg-primary/20 blur-sm" />
        <div className="footer-particle absolute bottom-40 left-[50%] w-3 h-3 rounded-full bg-secondary/20 blur-sm" />
        <div className="footer-particle absolute bottom-20 right-[15%] w-2 h-2 rounded-full bg-accent/20 blur-sm" />
      </div>

      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-card to-card pointer-events-none" />

      <div className="container-custom relative z-10">
        {/* Main Footer Content */}
        <div ref={contentRef} className="py-16 md:py-20">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-12">
            {/* Brand Column */}
            <div className="col-span-2 md:col-span-3 lg:col-span-2">
              <a href="#" className="flex items-center gap-2 mb-6">
                <div className="relative">
                  <Globe className="w-8 h-8 text-primary" weight="duotone" />
                  <div className="absolute inset-0 blur-lg bg-primary/30 rounded-full" />
                </div>
                <span className="text-2xl font-bold gradient-text">Voyager</span>
              </a>
              <p className="text-muted-foreground mb-6 max-w-xs">
                Discover breathtaking destinations and create unforgettable memories 
                with our immersive travel experiences.
              </p>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span>Made with</span>
                <Heart className="w-4 h-4 text-accent" weight="fill" />
                <span>for travelers worldwide</span>
              </div>
            </div>

            {/* Destinations */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Destinations</h4>
              <ul className="space-y-3">
                {footerLinks.destinations.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-muted-foreground hover:text-primary transition-colors duration-300 text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-muted-foreground hover:text-primary transition-colors duration-300 text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Support</h4>
              <ul className="space-y-3">
                {footerLinks.support.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-muted-foreground hover:text-primary transition-colors duration-300 text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Legal</h4>
              <ul className="space-y-3">
                {footerLinks.legal.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-muted-foreground hover:text-primary transition-colors duration-300 text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground text-center md:text-left">
            © {new Date().getFullYear()} Voyager. All rights reserved.
          </p>

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors duration-300 group"
          >
            <span>Back to top</span>
            <ArrowUp className="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-1" weight="bold" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
