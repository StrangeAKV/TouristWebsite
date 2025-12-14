import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { motion } from 'framer-motion';
import { 
  EnvelopeSimple, 
  Phone, 
  MapPin, 
  PaperPlaneTilt,
  InstagramLogo,
  TwitterLogo,
  LinkedinLogo,
  WhatsappLogo
} from '@phosphor-icons/react';
import { Button } from '@/components/ui/button';

const socialLinks = [
  { icon: InstagramLogo, href: '#', label: 'Instagram' },
  { icon: TwitterLogo, href: '#', label: 'Twitter' },
  { icon: LinkedinLogo, href: '#', label: 'LinkedIn' },
  { icon: WhatsappLogo, href: '#', label: 'WhatsApp' },
];

const Contact = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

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

    // Form animation
    if (formRef.current) {
      const inputs = formRef.current.querySelectorAll('.form-input');
      gsap.fromTo(
        inputs,
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: formRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }

    // Info cards animation
    if (infoRef.current) {
      const cards = infoRef.current.querySelectorAll('.info-card');
      gsap.fromTo(
        cards,
        { opacity: 0, x: 30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: infoRef.current,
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Animate button
    gsap.to('.submit-contact', {
      scale: 0.95,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
    });

    setTimeout(() => {
      setIsSubmitting(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 2000);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="section-padding bg-background relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-t from-muted/10 via-transparent to-transparent" />
        <div className="orb w-[400px] h-[400px] -bottom-32 left-1/4 opacity-10" />
        <div className="orb w-[300px] h-[300px] top-32 right-1/4 opacity-10" style={{ background: 'linear-gradient(135deg, hsl(315 90% 60%), hsl(265 80% 55%))' }} />
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div ref={headingRef} className="text-center mb-16">
          <span className="inline-flex items-center gap-2 text-primary text-sm font-medium mb-4">
            <EnvelopeSimple className="w-4 h-4" weight="fill" />
            GET IN TOUCH
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-foreground">Let's Plan Your </span>
            <span className="gradient-text">Journey</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Have questions or ready to start planning? Our travel experts are here to help 
            you create unforgettable experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Form */}
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="glass-card p-8"
          >
            <h3 className="text-2xl font-bold text-foreground mb-6">Send us a message</h3>

            <div className="space-y-6">
              <div className="form-input">
                <label className="text-sm font-medium text-foreground mb-2 block">
                  Your Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
                  className="input-glass"
                  required
                />
              </div>

              <div className="form-input">
                <label className="text-sm font-medium text-foreground mb-2 block">
                  Email Address
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="john@example.com"
                  className="input-glass"
                  required
                />
              </div>

              <div className="form-input">
                <label className="text-sm font-medium text-foreground mb-2 block">
                  Subject
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Trip to Paris"
                  className="input-glass"
                  required
                />
              </div>

              <div className="form-input">
                <label className="text-sm font-medium text-foreground mb-2 block">
                  Message
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your dream trip..."
                  rows={4}
                  className="input-glass resize-none"
                  required
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                size="lg"
                className="submit-contact w-full group bg-primary text-primary-foreground hover:bg-primary/90 glow-cyan"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                    Sending...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <PaperPlaneTilt className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" weight="fill" />
                    Send Message
                  </span>
                )}
              </Button>
            </div>
          </form>

          {/* Contact Info */}
          <div ref={infoRef} className="space-y-6">
            {/* Info Cards */}
            <div className="info-card glass-card p-6 flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <EnvelopeSimple className="w-6 h-6 text-primary" weight="duotone" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Email Us</h4>
                <p className="text-muted-foreground">hello@voyager.travel</p>
                <p className="text-muted-foreground">support@voyager.travel</p>
              </div>
            </div>

            <div className="info-card glass-card p-6 flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-secondary" weight="duotone" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Call Us</h4>
                <p className="text-muted-foreground">+1 (555) 123-4567</p>
                <p className="text-sm text-muted-foreground">Mon - Fri, 9am - 6pm EST</p>
              </div>
            </div>

            <div className="info-card glass-card p-6 flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-accent" weight="duotone" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Visit Us</h4>
                <p className="text-muted-foreground">123 Travel Street</p>
                <p className="text-muted-foreground">New York, NY 10001</p>
              </div>
            </div>

            {/* Social Links */}
            <div className="info-card glass-card p-6">
              <h4 className="font-semibold text-foreground mb-4">Follow Us</h4>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-12 h-12 glass rounded-xl flex items-center justify-center text-muted-foreground hover:text-primary hover:glow-cyan transition-all duration-300"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" weight="fill" />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
