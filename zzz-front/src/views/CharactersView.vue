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
const limit = 12;
const total = ref(0);

const filters = ref({ faction_id: '', attribute: '', role_type: '' });
const attributes = ['物理', '火', '冰', '电', '以太'];
const roles = ['强攻', '击破', '异常', '支援', '防护'];

const loadData = async () => {
  try {
    const params = { page: page.value, limit, ...filters.value };
    Object.keys(params).forEach(k => { if (!params[k]) delete params[k]; });
    const res = await getCharacters(params);
    list.value = res.data?.list || [];
    total.value = res.data?.total || 0;
  } catch {
    list.value = [
      { id: 1, name: '安比', slug: 'anby', name_en: 'ANBY', faction_name: '狡兔屋', attribute: '电', role_type: '强攻', story: '狡兔屋成员，沉默寡言的剑士。', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20girl%20with%20long%20dark%20hair%20holding%20katana%20sword%20electric%20purple%20aura%20cyberpunk%20style%20portrait&image_size=portrait_4_3' },
      { id: 2, name: '妮可', slug: 'nicole', name_en: 'NICOLE', faction_name: '狡兔屋', attribute: '以太', role_type: '支援', story: '狡兔屋老大，精明能干的商人。', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20girl%20with%20colorful%20dyed%20hair%20playful%20expression%20business%20suit%20purple%20aura%20cyberpunk%20portrait&image_size=portrait_4_3' },
      { id: 3, name: '艾莲', slug: 'ellen', name_en: 'ELLEN', faction_name: '维多利亚家政', attribute: '冰', role_type: '强攻', story: '维多利亚家政的王牌女仆。', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20maid%20girl%20with%20white%20hair%20shark%20teeth%20smile%20ice%20blue%20aura%20elegant%20portrait&image_size=portrait_4_3' },
      { id: 4, name: '本', slug: 'ben', name_en: 'BEN', faction_name: '白祇重工', attribute: '火', role_type: '防护', story: '白祇重工的防护型代理人。', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20male%20mechanical%20engineer%20strong%20build%20fire%20orange%20aura%20industrial%20style%20portrait&image_size=portrait_4_3' },
      { id: 5, name: '格莉丝', slug: 'grace', name_en: 'GRACE', faction_name: '白祇重工', attribute: '电', role_type: '异常', story: '白祇重工工程师，机械改造专家。', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20girl%20engineer%20goggles%20mechanical%20parts%20electric%20yellow%20aura%20industrial%20portrait&image_size=portrait_4_3' },
      { id: 6, name: '比利', slug: 'billy', name_en: 'BILLY', faction_name: '狡兔屋', attribute: '物理', role_type: '强攻', story: '狡兔屋的机器人成员，双枪射击手。', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20robot%20boy%20twin%20guns%20silver%20metallic%20body%20blue%20lights%20cyberpunk%20portrait&image_size=portrait_4_3' },
    ];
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
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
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
