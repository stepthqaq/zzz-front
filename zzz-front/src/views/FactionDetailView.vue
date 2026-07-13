<template>
  <div class="faction-page">
    <AppNav />
    <div class="faction-page__content section" v-if="faction">
      <h1 class="section-title">{{ faction.name }}</h1>
      <p class="faction-page__desc">{{ faction.description }}</p>
      <div class="faction-page__story" v-if="faction.story">
        <h3>背景设定</h3>
        <p>{{ faction.story }}</p>
      </div>
      <h3 class="faction-page__sub">所属代理人</h3>
      <div class="faction-page__grid">
        <CharacterCard
          v-for="char in faction.characters"
          :key="char.id"
          :character="{ ...char, faction_name: faction.name }"
        />
      </div>
    </div>
    <div v-else class="section"><p>加载中...</p></div>
    <AppFooter />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import AppNav from '@/components/layout/AppNav.vue';
import AppFooter from '@/components/layout/AppFooter.vue';
import CharacterCard from '@/components/character/CharacterCard.vue';
import { getFaction } from '@/api/faction';

const route = useRoute();
const faction = ref(null);

onMounted(async () => {
  try {
    const res = await getFaction(route.params.slug);
    faction.value = res.data;
  } catch { /* ignore */ }
});
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.faction-page {
  background: $bg-primary;
  min-height: 100vh;
  padding-top: $nav-height;

  &__desc { color: $text-muted; line-height: 1.8; margin-bottom: 2rem; transform: skewX(-1deg); }
  &__story {
    margin-bottom: 3rem;
    h3 { color: $neon-purple; margin-bottom: 0.75rem; font-style: italic; }
    p { color: $text-muted; line-height: 1.8; }
  }
  &__sub {
    font-family: $font-display;
    font-style: italic;
    color: $neon-blue;
    margin-bottom: 1.5rem;
    transform: skewX(-4deg);
  }
  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 1.5rem;
  }
}
</style>
