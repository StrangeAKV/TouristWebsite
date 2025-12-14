import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { motion } from 'framer-motion';
import { 
  MapPin, 
  Calendar, 
  Wallet, 
  Users, 
  Sparkle, 
  ArrowRight,
  Airplane,
  Backpack,
  Bed,
  Heart
} from '@phosphor-icons/react';
import { Button } from '@/components/ui/button';

const travelTypes = [
  { id: 'adventure', label: 'Adventure', icon: Backpack },
  { id: 'relaxation', label: 'Relaxation', icon: Bed },
  { id: 'culture', label: 'Culture', icon: Heart },
  { id: 'family', label: 'Family', icon: Users },
];

const popularDestinations = [
  'Paris, France',
  'Tokyo, Japan',
  'Bali, Indonesia',
  'Maldives',
  'Swiss Alps',
  'Santorini, Greece',
];

const TripPlanner = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const [formData, setFormData] = useState({
    destination: '',
    startDate: '',
    endDate: '',
    budget: '',
    travelType: '',
    travelers: '2',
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

    // Form elements stagger animation
    if (formRef.current) {
      const inputs = formRef.current.querySelectorAll('.form-element');
      gsap.fromTo(
        inputs,
        { opacity: 0, x: -40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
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

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Animate submit button
    gsap.to('.submit-btn', {
      scale: 0.95,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      ease: "power2.inOut",
    });

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      // Show success state
    }, 2000);
  };

  return (
    <section
      id="trip-planner"
      ref={sectionRef}
      className="section-padding relative overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/5 to-background" />
        <div className="orb w-[600px] h-[600px] -top-32 left-1/2 -translate-x-1/2 opacity-10" />
        <div className="orb w-[400px] h-[400px] bottom-0 right-0 opacity-10" style={{ background: 'linear-gradient(135deg, hsl(315 90% 60%), hsl(265 80% 55%))' }} />
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div ref={headingRef} className="text-center mb-16">
          <span className="inline-flex items-center gap-2 text-primary text-sm font-medium mb-4">
            <Sparkle className="w-4 h-4" weight="fill" />
            AI-POWERED PLANNING
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-foreground">Plan Your </span>
            <span className="gradient-text">Dream Trip</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Let our AI craft the perfect itinerary based on your preferences. 
            Just tell us what you're looking for.
          </p>
        </div>

        {/* Planner Form */}
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="max-w-4xl mx-auto"
        >
          <div className="glass-card p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {/* Destination */}
              <div className="form-element md:col-span-2">
                <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-3">
                  <MapPin className="w-4 h-4 text-primary" weight="duotone" />
                  Destination
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={formData.destination}
                    onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                    placeholder="Where do you want to go?"
                    className="input-glass text-lg"
                    list="destinations"
                  />
                  <datalist id="destinations">
                    {popularDestinations.map((dest) => (
                      <option key={dest} value={dest} />
                    ))}
                  </datalist>
                </div>
              </div>

              {/* Start Date */}
              <div className="form-element">
                <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-3">
                  <Calendar className="w-4 h-4 text-primary" weight="duotone" />
                  Start Date
                </label>
                <input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  className="input-glass"
                />
              </div>

              {/* End Date */}
              <div className="form-element">
                <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-3">
                  <Calendar className="w-4 h-4 text-primary" weight="duotone" />
                  End Date
                </label>
                <input
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                  className="input-glass"
                />
              </div>

              {/* Budget */}
              <div className="form-element">
                <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-3">
                  <Wallet className="w-4 h-4 text-primary" weight="duotone" />
                  Budget
                </label>
                <select
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  className="input-glass"
                >
                  <option value="">Select budget</option>
                  <option value="budget">Budget ($500-$1000)</option>
                  <option value="mid">Mid-range ($1000-$3000)</option>
                  <option value="luxury">Luxury ($3000-$5000)</option>
                  <option value="premium">Premium ($5000+)</option>
                </select>
              </div>

              {/* Travelers */}
              <div className="form-element">
                <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-3">
                  <Users className="w-4 h-4 text-primary" weight="duotone" />
                  Travelers
                </label>
                <select
                  value={formData.travelers}
                  onChange={(e) => setFormData({ ...formData, travelers: e.target.value })}
                  className="input-glass"
                >
                  <option value="1">1 Traveler</option>
                  <option value="2">2 Travelers</option>
                  <option value="3">3 Travelers</option>
                  <option value="4">4 Travelers</option>
                  <option value="5+">5+ Travelers</option>
                </select>
              </div>

              {/* Travel Type */}
              <div className="form-element md:col-span-2">
                <label className="flex items-center gap-2 text-sm font-medium text-foreground mb-3">
                  <Airplane className="w-4 h-4 text-primary" weight="duotone" />
                  Travel Type
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {travelTypes.map((type) => (
                    <motion.button
                      key={type.id}
                      type="button"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setFormData({ ...formData, travelType: type.id })}
                      className={`flex flex-col items-center gap-2 p-4 rounded-xl border transition-all duration-300 ${
                        formData.travelType === type.id
                          ? 'border-primary bg-primary/10 text-primary'
                          : 'border-white/10 hover:border-white/20 text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      <type.icon className="w-6 h-6" weight="duotone" />
                      <span className="text-sm font-medium">{type.label}</span>
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="mt-10 text-center">
              <Button
                type="submit"
                disabled={isSubmitting}
                size="lg"
                className="submit-btn group bg-primary text-primary-foreground hover:bg-primary/90 px-12 py-6 text-lg glow-cyan pulse-glow disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                    Generating...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Sparkle className="w-5 h-5" weight="fill" />
                    Generate My Trip Plan
                    <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" weight="bold" />
                  </span>
                )}
              </Button>

              <p className="text-sm text-muted-foreground mt-4">
                Powered by AI • Personalized itineraries in seconds
              </p>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};

export default TripPlanner;
