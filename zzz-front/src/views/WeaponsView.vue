<template>
  <div class="weapons-page">
    <AppNav />
    <div class="section">
      <h1 class="section-title">音擎武器库</h1>
      <div class="weapons-page__grid">
        <article v-for="w in list" :key="w.id" class="weapon-card">
          <div class="weapon-card__rarity">{{ w.rarity === 5 ? 'S' : 'A' }}</div>
          <h3>{{ w.name }}</h3>
          <div class="weapon-card__stats">
            <span>基础攻击 {{ w.base_atk }}</span>
          </div>
          <p>{{ w.description }}</p>
        </article>
      </div>
    </div>
    <AppFooter />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import AppNav from '@/components/layout/AppNav.vue';
import AppFooter from '@/components/layout/AppFooter.vue';
import { getWeapons } from '@/api/weapon';

const list = ref([]);

onMounted(async () => {
  try {
    const res = await getWeapons({ limit: 20 });
    list.value = res.data?.list || [];
  } catch {
    list.value = [
      { id: 1, name: '星徽引擎', rarity: 5, base_atk: 713, description: 'S级电属性音擎。' },
      { id: 2, name: '燃狱齿轮', rarity: 5, base_atk: 713, description: 'S级火属性音擎。' },
    ];
  }
});
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;
@use '@/assets/styles/mixins' as *;

.weapons-page {
  background: $bg-primary;
  min-height: 100vh;
  padding-top: $nav-height;

  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: 1.5rem;
  }
}

.weapon-card {
  @include film-border;
  @include scanlines;
  @include hover-tilt-glow($neon-purple);
  padding: 1.5rem;
  transform: skewX(-2deg);

  &__rarity {
    display: inline-block;
    padding: 0.2rem 0.6rem;
    background: $neon-purple;
    color: #000;
    font-weight: 900;
    font-size: 0.8rem;
    transform: skewX(-4deg);
    margin-bottom: 0.75rem;
  }

  h3 {
    font-family: $font-display;
    font-style: italic;
    font-size: 1.2rem;
    margin-bottom: 0.5rem;
    transform: skewX(-3deg);
  }

  &__stats {
    background: rgba($neon-blue, 0.1);
    border-left: 3px solid $neon-blue;
    padding: 0.5rem 0.75rem;
    margin-bottom: 0.75rem;
    font-size: 0.85rem;
    transform: skewX(-2deg);
  }

  p { color: $text-muted; font-size: 0.85rem; line-height: 1.6; }
}
</style>
