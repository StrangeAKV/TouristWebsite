import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Star, Airplane, Calendar } from '@phosphor-icons/react';
import { Button } from '@/components/ui/button';

interface Destination {
  id: number;
  name: string;
  country: string;
  coordinates: { lat: number; lng: number };
  image: string;
  rating: number;
  description: string;
  flightTime: string;
}

const destinations: Destination[] = [
  {
    id: 1,
    name: 'Paris',
    country: 'France',
    coordinates: { lat: 48.8566, lng: 2.3522 },
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&auto=format&fit=crop&q=80',
    rating: 4.9,
    description: 'The City of Light awaits with iconic landmarks and romantic charm.',
    flightTime: '7h 30m',
  },
  {
    id: 2,
    name: 'Tokyo',
    country: 'Japan',
    coordinates: { lat: 35.6762, lng: 139.6503 },
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&auto=format&fit=crop&q=80',
    rating: 4.8,
    description: 'Where ancient traditions meet cutting-edge technology.',
    flightTime: '14h 15m',
  },
  {
    id: 3,
    name: 'New York',
    country: 'USA',
    coordinates: { lat: 40.7128, lng: -74.006 },
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&auto=format&fit=crop&q=80',
    rating: 4.7,
    description: 'The city that never sleeps, full of endless possibilities.',
    flightTime: '8h 45m',
  },
  {
    id: 4,
    name: 'Dubai',
    country: 'UAE',
    coordinates: { lat: 25.2048, lng: 55.2708 },
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400&auto=format&fit=crop&q=80',
    rating: 4.8,
    description: 'A futuristic oasis of luxury and architectural marvels.',
    flightTime: '12h 30m',
  },
  {
    id: 5,
    name: 'Sydney',
    country: 'Australia',
    coordinates: { lat: -33.8688, lng: 151.2093 },
    image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=400&auto=format&fit=crop&q=80',
    rating: 4.9,
    description: 'Stunning harbors, iconic opera house, and beautiful beaches.',
    flightTime: '20h 00m',
  },
];

const MapSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);

  useEffect(() => {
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

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  // Calculate marker position based on coordinates (simplified projection)
  const getMarkerPosition = (lat: number, lng: number) => {
    const x = ((lng + 180) / 360) * 100;
    const y = ((90 - lat) / 180) * 100;
    return { x: `${x}%`, y: `${y}%` };
  };

  return (
    <section
      id="map"
      ref={sectionRef}
      className="section-padding bg-background relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-muted/5 to-transparent" />
        <div className="orb w-[600px] h-[600px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5" />
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div ref={headingRef} className="text-center mb-16">
          <span className="inline-flex items-center gap-2 text-primary text-sm font-medium mb-4">
            <MapPin className="w-4 h-4" weight="fill" />
            INTERACTIVE MAP
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-foreground">Your World </span>
            <span className="gradient-text">Awaits</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Click on any destination marker to discover amazing places around the globe.
          </p>
        </div>

        {/* Map Container */}
        <div className="relative glass-card p-4 md:p-8 overflow-hidden">
          {/* World Map SVG Background */}
          <div className="relative aspect-[2/1] min-h-[400px] rounded-xl overflow-hidden bg-muted/20">
            {/* Simplified world map with gradient */}
            <div className="absolute inset-0 bg-gradient-radial from-primary/5 via-transparent to-transparent" />
            
            {/* Grid lines for map effect */}
            <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
                  <path d="M 50 0 L 0 0 0 50" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-primary" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>

            {/* Connection lines between markers */}
            <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 1 }}>
              {destinations.map((dest, index) => {
                if (index === 0) return null;
                const pos1 = getMarkerPosition(destinations[0].coordinates.lat, destinations[0].coordinates.lng);
                const pos2 = getMarkerPosition(dest.coordinates.lat, dest.coordinates.lng);
                return (
                  <line
                    key={dest.id}
                    x1={pos1.x}
                    y1={pos1.y}
                    x2={pos2.x}
                    y2={pos2.y}
                    stroke="hsl(var(--primary))"
                    strokeWidth="1"
                    strokeOpacity="0.2"
                    strokeDasharray="5,5"
                  />
                );
              })}
            </svg>

            {/* Destination Markers */}
            {destinations.map((destination) => {
              const position = getMarkerPosition(
                destination.coordinates.lat,
                destination.coordinates.lng
              );
              const isSelected = selectedDestination?.id === destination.id;

              return (
                <button
                  key={destination.id}
                  onClick={() => setSelectedDestination(destination)}
                  className={`absolute transform -translate-x-1/2 -translate-y-1/2 z-10 group ${
                    isSelected ? 'z-20' : ''
                  }`}
                  style={{ left: position.x, top: position.y }}
                >
                  {/* Marker */}
                  <div className={`relative transition-all duration-300 ${isSelected ? 'scale-125' : 'group-hover:scale-110'}`}>
                    {/* Pulse effect */}
                    <div className={`absolute inset-0 rounded-full bg-primary animate-ping opacity-30 ${isSelected ? '' : 'group-hover:opacity-50'}`} />
                    
                    {/* Marker icon */}
                    <div className={`relative w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isSelected 
                        ? 'bg-primary glow-cyan' 
                        : 'bg-primary/80 group-hover:bg-primary group-hover:glow-cyan'
                    }`}>
                      <MapPin className="w-4 h-4 md:w-5 md:h-5 text-primary-foreground" weight="fill" />
                    </div>

                    {/* Tooltip */}
                    <div className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-2 whitespace-nowrap transition-all duration-300 ${
                      isSelected ? 'opacity-100 visible' : 'opacity-0 invisible group-hover:opacity-100 group-hover:visible'
                    }`}>
                      <div className="glass px-3 py-1 rounded-full text-xs font-medium">
                        {destination.name}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Info Panel */}
          <AnimatePresence>
            {selectedDestination && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="absolute top-4 right-4 md:top-8 md:right-8 w-72 md:w-80 glass rounded-2xl overflow-hidden z-30"
              >
                {/* Image */}
                <div className="relative h-40">
                  <img
                    src={selectedDestination.image}
                    alt={selectedDestination.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                  
                  {/* Close button */}
                  <button
                    onClick={() => setSelectedDestination(null)}
                    className="absolute top-3 right-3 w-8 h-8 glass rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
                  >
                    <X className="w-4 h-4" weight="bold" />
                  </button>

                  {/* Rating */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1 glass px-2 py-1 rounded-full">
                    <Star className="w-4 h-4 text-yellow-400" weight="fill" />
                    <span className="text-xs font-medium">{selectedDestination.rating}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="text-lg font-bold text-foreground">
                    {selectedDestination.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    {selectedDestination.country}
                  </p>
                  <p className="text-sm text-muted-foreground mb-4">
                    {selectedDestination.description}
                  </p>

                  {/* Flight info */}
                  <div className="flex items-center gap-4 mb-4 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Airplane className="w-4 h-4 text-primary" weight="duotone" />
                      <span>{selectedDestination.flightTime}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="w-4 h-4 text-primary" weight="duotone" />
                      <span>Year-round</span>
                    </div>
                  </div>

                  <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                    Explore {selectedDestination.name}
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default MapSection;
