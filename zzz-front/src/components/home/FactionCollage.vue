<template>
  <section class="faction-collage section">
    <h2 class="section-title">阵营</h2>
    <div class="faction-collage__grid">
      <article
        v-for="(f, i) in factions"
        :key="f.id"
        class="faction-collage__card"
        :style="{ '--delay': `${i * 0.1}s`, '--accent': accentColors[i % accentColors.length] }"
        @click="$router.push(`/factions/${f.slug}`)"
      >
        <div class="faction-collage__inner">
          <h3 class="faction-collage__name">{{ f.name }}</h3>
          <p class="faction-collage__desc">{{ f.description }}</p>
          <span class="faction-collage__arrow">→</span>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
defineProps({
  factions: { type: Array, default: () => [] },
});

const accentColors = ['#ff3e80', '#00d0ff', '#b040ff', '#ff3e80'];
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;
@use '@/assets/styles/mixins' as *;

.faction-collage {
  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 1.5rem;
  }

  &__card {
    @include film-border;
    @include scanlines;
    @include hover-tilt-glow(var(--accent, $neon-blue));
    cursor: pointer;
    transform: skewX(-2deg) rotate(var(--rotate, 0deg));
    animation: fade-up 0.8s ease forwards;
    animation-delay: var(--delay);
    opacity: 0;

    &:nth-child(odd) { --rotate: -1deg; }
    &:nth-child(even) { --rotate: 1deg; margin-top: 1.5rem; }
  }

  &__inner {
    padding: 2rem;
    transform: skewX(2deg);
  }

  &__name {
    font-family: $font-display;
    font-size: 1.5rem;
    font-style: italic;
    color: var(--accent, $neon-blue);
    transform: skewX(-4deg);
    margin-bottom: 0.75rem;
    text-shadow: 0 0 12px rgba(var(--accent), 0.5);
  }

  &__desc {
    color: $text-muted;
    font-size: 0.9rem;
    line-height: 1.6;
    transform: skewX(-1deg);
  }

  &__arrow {
    display: block;
    margin-top: 1rem;
    font-size: 1.5rem;
    color: var(--accent, $neon-blue);
    transform: skewX(-4deg);
  }
}
</style>
