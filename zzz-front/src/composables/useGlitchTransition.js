import gsap from 'gsap';

/** 页面切换：黑场 + 电视干扰 */
export function useGlitchTransition(overlayEl, onMid) {
  const tl = gsap.timeline();
  tl.to(overlayEl, { opacity: 1, duration: 0.15 })
    .to(overlayEl, { scaleY: 0.02, duration: 0.1, onComplete: onMid })
    .to(overlayEl, { scaleY: 1, opacity: 0, duration: 0.2, ease: 'power2.inOut' });
  return tl;
}
