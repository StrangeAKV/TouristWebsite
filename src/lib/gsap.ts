import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Default animation configurations
export const defaultEase = "power3.out";
export const smoothEase = "power2.inOut";
export const bounceEase = "elastic.out(1, 0.5)";

// Fade in animation
export const fadeIn = (element: string | Element, delay = 0, duration = 1) => {
  return gsap.fromTo(
    element,
    { opacity: 0, y: 40 },
    { opacity: 1, y: 0, duration, delay, ease: defaultEase }
  );
};

// Fade in with blur
export const fadeInBlur = (element: string | Element, delay = 0, duration = 1) => {
  return gsap.fromTo(
    element,
    { opacity: 0, y: 40, filter: "blur(20px)" },
    { opacity: 1, y: 0, filter: "blur(0px)", duration, delay, ease: defaultEase }
  );
};

// Scale in animation
export const scaleIn = (element: string | Element, delay = 0, duration = 0.8) => {
  return gsap.fromTo(
    element,
    { opacity: 0, scale: 0.8 },
    { opacity: 1, scale: 1, duration, delay, ease: defaultEase }
  );
};

// Slide from left
export const slideFromLeft = (element: string | Element, delay = 0, duration = 1) => {
  return gsap.fromTo(
    element,
    { opacity: 0, x: -60 },
    { opacity: 1, x: 0, duration, delay, ease: defaultEase }
  );
};

// Slide from right
export const slideFromRight = (element: string | Element, delay = 0, duration = 1) => {
  return gsap.fromTo(
    element,
    { opacity: 0, x: 60 },
    { opacity: 1, x: 0, duration, delay, ease: defaultEase }
  );
};

// Stagger animation
export const staggerFadeIn = (elements: string | Element[], stagger = 0.1, delay = 0) => {
  return gsap.fromTo(
    elements,
    { opacity: 0, y: 40 },
    { opacity: 1, y: 0, duration: 0.8, stagger, delay, ease: defaultEase }
  );
};

// Create scroll trigger animation
export const createScrollTrigger = (
  element: string | Element,
  animation: gsap.core.Tween,
  start = "top 80%",
  end = "bottom 20%"
) => {
  return ScrollTrigger.create({
    trigger: element,
    start,
    end,
    animation,
    toggleActions: "play none none reverse",
  });
};

// Parallax effect
export const parallax = (element: string | Element, yPercent = 30) => {
  return gsap.to(element, {
    yPercent,
    ease: "none",
    scrollTrigger: {
      trigger: element,
      start: "top bottom",
      end: "bottom top",
      scrub: true,
    },
  });
};

// Floating animation
export const floatingAnimation = (element: string | Element, yOffset = 25, duration = 4) => {
  return gsap.to(element, {
    y: -yOffset,
    duration,
    repeat: -1,
    yoyo: true,
    ease: "power1.inOut",
  });
};

// Progress bar animation
export const animateProgress = (
  element: string | Element,
  duration = 2.5,
  onUpdate?: (progress: number) => void,
  onComplete?: () => void
) => {
  return gsap.to(element, {
    width: "100%",
    duration,
    ease: "power2.out",
    onUpdate: function() {
      if (onUpdate) {
        onUpdate(this.progress());
      }
    },
    onComplete,
  });
};

export { gsap, ScrollTrigger };
