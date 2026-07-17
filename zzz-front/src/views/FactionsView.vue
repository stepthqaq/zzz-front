<template>
  <div class="factions-view">
    <AppNav />

    <section class="factions-hero">
      <div class="factions-hero__content">
        <h1 class="factions-hero__title">阵营</h1>
        <p class="factions-hero__desc">新艾利都各大组织与势力</p>
      </div>
    </section>

    <section class="factions-list">
      <div class="factions-list__inner">
        <div
          v-for="faction in factionsWithCharacters"
          :key="faction.id"
          class="faction-group"
        >
          <div class="faction-header">
            <div class="faction-header__icon-wrap">
              <img
                v-if="faction.icon"
                :src="faction.icon"
                :alt="faction.name"
                class="faction-header__icon"
              />
              <div v-else class="faction-header__icon-placeholder">
                <span>{{ faction.name?.[0] }}</span>
              </div>
            </div>
            <div class="faction-header__info">
              <h2 class="faction-header__name">{{ faction.name }}</h2>
              <p class="faction-header__desc">{{ faction.description }}</p>
            </div>
            <div class="faction-header__line"></div>
          </div>

          <div class="faction-characters">
            <div
              v-for="char in faction.characters"
              :key="char.id"
              class="faction-character-card"
              :class="{ 'is-active': activeCharacter === char.id }"
              @click="selectCharacter(char)"
            >
              <div class="faction-character-card__img-wrap">
                <img
                  :src="char.portrait"
                  :alt="char.name"
                  class="faction-character-card__img"
                />
              </div>
              <div class="faction-character-card__name">{{ char.name }}</div>
              <div class="faction-character-card__tags">
                <span class="faction-character-card__tag">{{ char.attribute }}</span>
                <span class="faction-character-card__tag">{{ char.role_type }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <AppFooter />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import AppNav from '@/components/layout/AppNav.vue';
import AppFooter from '@/components/layout/AppFooter.vue';
import { getCharacters } from '@/api/character';
import { getFactions } from '@/api/faction';

const factions = ref([]);
const characters = ref([]);
const activeCharacter = ref(null);

const factionsWithCharacters = computed(() => {
  return factions.value.map(faction => ({
    ...faction,
    characters: characters.value.filter(char => char.faction_id === faction.id)
  })).filter(faction => faction.characters.length > 0);
});

const selectCharacter = (char) => {
  activeCharacter.value = char.id;
  window.location.href = `/characters/${char.slug}`;
};

onMounted(async () => {
  const factionsRes = await getFactions();
  factions.value = factionsRes.data?.list || factionsRes.data || [];
  
  const charactersRes = await getCharacters({ limit: 100 });
  characters.value = charactersRes.data?.list || charactersRes.data || [];
});
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.factions-view {
  min-height: 100vh;
  background: $bg-primary;
}

.factions-hero {
  padding: 80px 20px 40px;
  text-align: center;
  background: $bg-secondary;
}

.factions-hero__title {
  font-family: $font-display;
  font-size: clamp(2rem, 5vw, 3.5rem);
  font-weight: 700;
  font-style: italic;
  transform: skewX($skew-angle);
  color: $text-primary;
  text-shadow: -3px 0 $neon-pink, 3px 0 $neon-blue;
  letter-spacing: 0.05em;
  margin-bottom: 10px;
}

.factions-hero__desc {
  font-size: 1.1rem;
  color: $text-muted;
}

.factions-list {
  padding: 40px 20px;
  padding-bottom: 80px;
}

.factions-list__inner {
  max-width: 1400px;
  margin: 0 auto;
}

.faction-group {
  margin-bottom: 60px;
}

.faction-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 28px;
}

.faction-header__icon-wrap {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: $bg-card;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
  border: 1px solid $border-white;
}

.faction-header__icon {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.faction-header__icon-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: 700;
  color: $text-muted;
}

.faction-header__info {
  flex: 1;
  min-width: 0;
}

.faction-header__name {
  font-size: 1.3rem;
  font-weight: 700;
  color: $text-primary;
  margin-bottom: 4px;
}

.faction-header__desc {
  font-size: 0.85rem;
  color: $text-muted;
}

.faction-header__line {
  flex: 3;
  height: 1px;
  background: linear-gradient(90deg, $neon-pink, $neon-purple, $neon-blue);
  min-width: 200px;
}

.faction-characters {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.faction-character-card {
  width: calc((100% - 48px) / 4);
  background: rgba($bg-secondary, 0.5);
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid transparent;
  position: relative;

  &:hover {
    transform: translateY(-6px);
    border-color: $neon-pink;
    box-shadow: 0 12px 32px rgba($neon-pink, 0.15);
  }

  &.is-active {
    border-color: $neon-pink;
    box-shadow: 0 8px 24px rgba($neon-pink, 0.2);
  }
}

.faction-character-card__img-wrap {
  width: 100%;
  padding-top: 145%;
  position: relative;
  background: $bg-secondary;
  overflow: hidden;
}

.faction-character-card__img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.faction-character-card__name {
  font-size: 0.95rem;
  font-weight: 600;
  color: $text-primary;
  text-align: center;
  padding: 10px 10px 5px;
}

.faction-character-card__tags {
  display: flex;
  justify-content: center;
  gap: 8px;
  padding: 0 10px 12px;
}

.faction-character-card__tag {
  font-size: 0.72rem;
  padding: 3px 10px;
  border-radius: 4px;
  background: rgba($neon-blue, 0.15);
  color: $neon-blue;
}

@media (max-width: 1200px) {
  .faction-character-card {
    width: calc((100% - 32px) / 3);
  }
}

@media (max-width: 992px) {
  .faction-character-card {
    width: calc((100% - 32px) / 3);
  }

  .faction-header__line {
    min-width: 100px;
  }
}

@media (max-width: 768px) {
  .faction-character-card {
    width: calc((100% - 16px) / 2);
  }

  .factions-hero__title {
    font-size: 1.8rem;
  }

  .faction-header {
    flex-wrap: wrap;
  }

  .faction-header__line {
    display: none;
  }
}

@media (max-width: 576px) {
  .faction-character-card {
    width: 100%;
  }
}
</style>