import { ref, onMounted, onUnmounted } from 'vue';

/** 导航滚动：透明 → 实色收缩 */
export function useNavScroll(threshold = 80) {
  const isScrolled = ref(false);
  const onScroll = () => { isScrolled.value = window.scrollY > threshold; };
  onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }));
  onUnmounted(() => window.removeEventListener('scroll', onScroll));
  return { isScrolled };
}
