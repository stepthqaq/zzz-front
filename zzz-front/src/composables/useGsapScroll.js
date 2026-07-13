import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** 滚动视差 + 分段渐入 */
export function useGsapScroll() {
  const fadeInOnScroll = (selector, stagger = 0.15) => {
    gsap.from(selector, {
      scrollTrigger: { trigger: selector, start: 'top 85%', toggleActions: 'play none none reverse' },
      y: 60,
      opacity: 0,
      skewY: 3,
      duration: 0.8,
      stagger,
      ease: 'power3.out',
    });
  };

  const parallax = (el, speed = 0.3) => {
    if (!el) return;
    gsap.to(el, {
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
      y: () => window.innerHeight * speed,
      ease: 'none',
    });
  };

  return { fadeInOnScroll, parallax };
}
