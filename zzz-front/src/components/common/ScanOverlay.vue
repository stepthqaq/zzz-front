<template>
  <div class="scan-overlay" aria-hidden="true">
    <div class="scan-overlay__line"></div>
  </div>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.scan-overlay {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  z-index: 5;

  &__line {
    position: absolute;
    left: 0; right: 0;
    height: 2px;
    background: rgba($neon-blue, 0.3);
    box-shadow: 0 0 8px rgba($neon-blue, 0.6);
    animation: scan-move 4s linear infinite;
  }
}

@keyframes scan-move {
  0%   { top: -2px; }
  100% { top: 100%; }
}
</style>
