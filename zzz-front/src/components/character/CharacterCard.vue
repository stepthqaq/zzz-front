<template>
  <article
    class="char-card"
    @mouseenter="onHover"
    @mouseleave="onLeave"
    @click="handleClick"
  >
    <div class="char-card__film" ref="cardRef">
      <div class="char-card__hole"></div>

      <div class="char-card__img-wrap">
        <div v-if="!character.avatar" class="char-card__placeholder">
          <span>{{ character.name?.[0] }}</span>
        </div>
        <img
          v-else
          :src="character.avatar"
          :alt="character.name"
          class="char-card__img"
          ref="imgRef"
          loading="lazy"
        />
      </div>

      <div class="char-card__info">
        <span class="char-card__name">{{ character.name }}</span>
        <span class="char-card__tag" :style="{ '--tag-color': tagColor }">
          {{ character.faction_name || '未知' }}
        </span>
        <span class="char-card__attr">{{ character.attribute }} · {{ character.role_type }}</span>
      </div>

      <div class="char-card__overlay"></div>
    </div>
  </article>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import gsap from 'gsap';

const router = useRouter();

const props = defineProps({
  character: { type: Object, required: true },
});

const cardRef = ref(null);
const imgRef = ref(null);

const tagColor = computed(() => {
  const map = { 
    '狡兔屋': '#ff3e80', 
    '白祇重工': '#00d0ff', 
    '维多利亚家政': '#b040ff',
    '罗斯凯利法·外务筹策局': '#88d4ff',
    '对空六课': '#4dd0e1',
    '刑侦特勤组': '#ff6600',
    '达识结社': '#ff6b9d',
    '云岿山': '#8bc34a',
    '怪啖屋': '#ffc107',
    '反舌鸟': '#e91e63',
    '防卫军·白狐小队': '#9c27b0',
    '天琴座': '#ff5722',
    '卡吕冬之子': '#607d8b',
    '奥波勒斯小队': '#3f51b5',
    '法厄同': '#795548',
    '都市秩序部': '#607d8b',
    '妄想天使': '#f44336',
    '坎卜斯黑枝': '#795548'
  };
  return map[props.character.faction_name] || '#00d0ff';
});

const handleClick = () => {
  if (props.character.slug) {
    router.push(`/characters/${props.character.slug}`);
  }
};

const onHover = () => {
  gsap.to(cardRef.value, {
    rotateY: -12, rotateX: 6, y: -8, duration: 0.4, ease: 'power2.out',
    boxShadow: '0 0 24px rgba(0,208,255,0.6), 0 0 48px rgba(0,208,255,0.3)',
  });
  if (imgRef.value) gsap.to(imgRef.value, { x: 8, duration: 0.6, ease: 'power1.out' });
};

const onLeave = () => {
  gsap.to(cardRef.value, {
    rotateY: 0, rotateX: 0, y: 0, duration: 0.4,
    boxShadow: '0 8px 32px rgba(0,0,0,0.6)',
  });
  if (imgRef.value) gsap.to(imgRef.value, { x: 0, duration: 0.4 });
};
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;
@use '@/assets/styles/mixins' as *;

.char-card {
  flex-shrink: 0;
  width: 220px;
  cursor: pointer;
  perspective: 800px;

  &__film {
    @include film-border;
    @include scanlines;
    @include noise-overlay(0.06);
    border-radius: 4px;
    overflow: hidden;
    position: relative;
    transform-style: preserve-3d;
    padding-top: 140%;
  }

  &__hole {
    position: absolute;
    top: 12px; right: 12px;
    width: 28px; height: 28px;
    border-radius: 50%;
    border: 3px solid rgba(255,255,255,0.6);
    background: $bg-primary;
    z-index: 3;
    box-shadow: inset 0 0 8px rgba(0,0,0,0.8);
  }

  &__img-wrap {
    position: absolute;
    inset: 0;
    overflow: hidden;
  }

  &__img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
    filter: contrast(1.1) saturate(1.2);
  }

  &__placeholder {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, rgba($neon-purple, 0.3), rgba($neon-blue, 0.2));
    span {
      font-family: $font-display;
      font-size: 4rem;
      font-style: italic;
      color: rgba(255,255,255,0.3);
    }
  }

  &__info {
    position: absolute;
    bottom: 0; left: 0; right: 0;
    padding: 0.75rem;
    background: linear-gradient(transient, rgba(0,0,0,0.85));
    background: linear-gradient(transparent, rgba(0,0,0,0.85));
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    z-index: 3;
  }

  &__name {
    font-family: $font-display;
    font-size: 1.1rem;
    font-style: italic;
    transform: skewX(-4deg);
    color: $text-primary;
    text-shadow: 0 0 8px rgba($neon-blue, 0.8);
  }

  &__tag {
    display: inline-block;
    font-size: 0.7rem;
    padding: 0.15rem 0.5rem;
    border: 1px solid var(--tag-color, $neon-blue);
    color: var(--tag-color, $neon-blue);
    transform: skewX(-6deg);
    align-self: flex-start;
  }

  &__attr {
    font-size: 0.65rem;
    color: $text-muted;
    transform: skewX(-2deg);
  }

  &__overlay {
    position: absolute;
    inset: 0;
    background: repeating-linear-gradient(
      0deg, transparent, transparent 3px,
      rgba(0,208,255,0.03) 3px, rgba(0,208,255,0.03) 4px
    );
    pointer-events: none;
    z-index: 2;
  }
}
</style>
