<template>
  <div class="characters-page">
    <AppNav />
    <div class="characters-page__header section">
      <h1 class="section-title">代理人图鉴</h1>

      <!-- 筛选栏 -->
      <div class="filter-bar">
        <select v-model="filters.faction_id" @change="loadData">
          <option value="">全部阵营</option>
          <option v-for="f in factionList" :key="f.id" :value="f.id">{{ f.name }}</option>
        </select>
        <select v-model="filters.attribute" @change="loadData">
          <option value="">全部属性</option>
          <option v-for="a in attributes" :key="a" :value="a">{{ a }}</option>
        </select>
        <select v-model="filters.role_type" @change="loadData">
          <option value="">全部定位</option>
          <option v-for="r in roles" :key="r" :value="r">{{ r }}</option>
        </select>
      </div>
    </div>

    <div class="characters-page__grid section">
      <CharacterCard
        v-for="char in list"
        :key="char.id"
        :character="char"
      />
    </div>

    <div class="pagination" v-if="total > limit">
      <button :disabled="page <= 1" @click="page--; loadData()">‹</button>
      <span>{{ page }} / {{ Math.ceil(total / limit) }}</span>
      <button :disabled="page >= Math.ceil(total / limit)" @click="page++; loadData()">›</button>
    </div>

    <AppFooter />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import AppNav from '@/components/layout/AppNav.vue';
import AppFooter from '@/components/layout/AppFooter.vue';
import CharacterCard from '@/components/character/CharacterCard.vue';
import { getCharacters } from '@/api/character';
import { getFactions } from '@/api/faction';

const list = ref([]);
const factionList = ref([]);
const page = ref(1);
const limit = 20;
const total = ref(0);

const filters = ref({ faction_id: '', attribute: '', role_type: '' });
const attributes = ['物理', '火', '冰', '电', '风', '以太', '凛刃', '烈霜'];
const roles = ['强攻', '击破', '异常', '支援', '防护', '命破'];

const loadData = async () => {
  try {
    const params = { page: page.value, limit, ...filters.value };
    Object.keys(params).forEach(k => { if (!params[k]) delete params[k]; });
    const res = await getCharacters(params);
    list.value = res.data?.list || [];
    total.value = res.data?.total || 0;
  } catch (error) {
    console.error('Failed to load characters:', error);
    list.value = [];
  }
};

onMounted(async () => {
  try {
    const res = await getFactions();
    factionList.value = res.data || [];
  } catch { /* ignore */ }
  loadData();
});
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;
@use '@/assets/styles/mixins' as *;

.characters-page {
  background: $bg-primary;
  min-height: 100vh;
  padding-top: $nav-height;

  &__grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 1.5rem;
  }
}

.filter-bar {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  margin-top: 1rem;

  select {
    padding: 0.5rem 1rem;
    background: rgba(20,20,30,0.9);
    border: 2px solid rgba($neon-blue, 0.4);
    color: $text-primary;
    font-family: $font-body;
    transform: skewX(-4deg);
    cursor: pointer;
    &:focus { outline: none; border-color: $neon-blue; }
  }
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  padding: 2rem;
  button {
    background: transparent;
    border: 1px solid $neon-blue;
    color: $neon-blue;
    width: 36px; height: 36px;
    cursor: pointer;
    &:disabled { opacity: 0.3; cursor: not-allowed; }
  }
}
</style>
