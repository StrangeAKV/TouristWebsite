import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { Star, MapPin, Calendar, ArrowRight } from '@phosphor-icons/react';

const destinations = [
  {
    id: 1,
    name: 'Santorini, Greece',
    image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&auto=format&fit=crop&q=80',
    description: 'Iconic white-washed buildings perched on volcanic cliffs overlooking the Aegean Sea.',
    rating: 4.9,
    bestSeason: 'Apr - Oct',
    category: 'Island Paradise',
  },
  {
    id: 2,
    name: 'Kyoto, Japan',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&auto=format&fit=crop&q=80',
    description: 'Ancient temples, traditional gardens, and the enchanting beauty of cherry blossoms.',
    rating: 4.8,
    bestSeason: 'Mar - May',
    category: 'Cultural Heritage',
  },
  {
    id: 3,
    name: 'Swiss Alps',
    image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&auto=format&fit=crop&q=80',
    description: 'Majestic mountain peaks, pristine lakes, and world-class skiing adventures.',
    rating: 4.9,
    bestSeason: 'Dec - Mar',
    category: 'Mountain Adventure',
  },
  {
    id: 4,
    name: 'Maldives',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&auto=format&fit=crop&q=80',
    description: 'Crystal-clear waters, overwater bungalows, and pristine coral reefs.',
    rating: 4.9,
    bestSeason: 'Nov - Apr',
    category: 'Tropical Escape',
  },
  {
    id: 5,
    name: 'Marrakech, Morocco',
    image: 'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=800&auto=format&fit=crop&q=80',
    description: 'Vibrant souks, stunning palaces, and the magic of the Sahara Desert.',
    rating: 4.7,
    bestSeason: 'Mar - May',
    category: 'Desert Mystique',
  },
  {
    id: 6,
    name: 'Bali, Indonesia',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&auto=format&fit=crop&q=80',
    description: 'Lush rice terraces, ancient temples, and world-renowned surfing spots.',
    rating: 4.8,
    bestSeason: 'Apr - Oct',
    category: 'Spiritual Retreat',
  },
];

const Destinations = () => {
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
      const cards = cardsRef.current.querySelectorAll('.destination-card');
      gsap.fromTo(
        cards,
        { opacity: 0, y: 60, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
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
      id="destinations"
      ref={sectionRef}
      className="section-padding gradient-radial-bg relative overflow-hidden"
    >
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="orb w-[500px] h-[500px] -top-64 -right-64 opacity-10" />
        <div className="orb w-[400px] h-[400px] -bottom-48 -left-48 opacity-10" style={{ background: 'linear-gradient(135deg, hsl(315 90% 60%), hsl(265 80% 55%))' }} />
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div ref={headingRef} className="text-center mb-16">
          <span className="inline-flex items-center gap-2 text-primary text-sm font-medium mb-4">
            <MapPin className="w-4 h-4" weight="fill" />
            FEATURED DESTINATIONS
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-foreground">Explore </span>
            <span className="gradient-text">Iconic Places</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From tropical paradises to ancient cultural wonders, discover destinations 
            that will take your breath away.
          </p>
        </div>

        {/* Destinations Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {destinations.map((destination) => (
            <div
              key={destination.id}
              className="destination-card group glass-card neon-border card-hover cursor-pointer overflow-hidden"
            >
              {/* Image */}
              <div className="relative h-56 -mx-6 -mt-6 mb-6 overflow-hidden">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4 glass px-3 py-1 rounded-full text-xs font-medium text-primary">
                  {destination.category}
                </div>

                {/* Rating */}
                <div className="absolute top-4 right-4 flex items-center gap-1 glass px-2 py-1 rounded-full">
                  <Star className="w-4 h-4 text-yellow-400" weight="fill" />
                  <span className="text-xs font-medium">{destination.rating}</span>
                </div>
              </div>

              {/* Content */}
              <div>
                <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                  {destination.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {destination.description}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4 text-primary" weight="duotone" />
                    <span>Best: {destination.bestSeason}</span>
                  </div>

                  <button className="flex items-center gap-1 text-primary text-sm font-medium group/btn">
                    <span>Explore</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" weight="bold" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="glass-button text-primary border-primary/30 hover:border-primary/60 inline-flex items-center gap-2 group">
            <span>View All Destinations</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" weight="bold" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Destinations;
