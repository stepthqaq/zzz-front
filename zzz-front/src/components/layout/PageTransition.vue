<template>
  <div class="page-transition">
    <div ref="overlay" class="page-transition__overlay"></div>
    <slot />
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import gsap from 'gsap';

const route = useRoute();
const overlay = ref(null);

watch(() => route.path, () => {
  if (!overlay.value) return;
  gsap.fromTo(overlay.value,
    { opacity: 0, scaleY: 0 },
    { opacity: 1, scaleY: 0.02, duration: 0.08, ease: 'power2.in',
      onComplete: () => {
        gsap.to(overlay.value, { opacity: 0, scaleY: 1, duration: 0.15, ease: 'power2.out' });
      }
    }
  );
});
</script>

<style lang="scss" scoped>
.page-transition {
  &__overlay {
    position: fixed;
    inset: 0;
    z-index: 9998;
    background: #000;
    pointer-events: none;
    opacity: 0;
    transform-origin: center;
    background-image: repeating-linear-gradient(
      0deg, transparent, transparent 2px,
      rgba(255,255,255,0.05) 2px, rgba(255,255,255,0.05) 4px
    );
  }
}
</style>
