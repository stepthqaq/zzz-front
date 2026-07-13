<template>
  <button class="neon-btn" :class="[`neon-btn--${variant}`]" @click="$emit('click')">
    <span><slot /></span>
  </button>
</template>

<script setup>
defineProps({
  variant: { type: String, default: 'blue' }, // blue | pink | purple
});
defineEmits(['click']);
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.neon-btn {
  padding: 0.75rem 2rem;
  font-family: $font-display;
  font-size: 0.9rem;
  font-style: italic;
  font-weight: 900;
  border: none;
  cursor: pointer;
  transform: skewX(-8deg);
  clip-path: polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%);
  transition: all 0.3s;

  span { display: inline-block; transform: skewX(8deg); }

  &--blue {
    background: $neon-blue;
    color: #000;
    box-shadow: 0 0 16px rgba($neon-blue, 0.5);
    &:hover { filter: brightness(1.2); box-shadow: 0 0 24px rgba($neon-blue, 0.8); }
  }

  &--pink {
    background: $neon-pink;
    color: #fff;
    box-shadow: 0 0 16px rgba($neon-pink, 0.5);
    &:hover { filter: brightness(1.2); box-shadow: 0 0 24px rgba($neon-pink, 0.8); }
  }

  &--purple {
    background: $neon-purple;
    color: #fff;
    box-shadow: 0 0 16px rgba($neon-purple, 0.5);
    &:hover { filter: brightness(1.2); }
  }
}
</style>
