<template>
  <div class="character-detail">
    <AppNav />

    <section class="character-hero">
      <div class="character-hero__content">
        <div class="character-hero__info">
          <div class="character-hero__faction">
            <span class="character-hero__faction-icon">{{ character.faction_name?.[0] }}</span>
            <span class="character-hero__faction-name">{{ character.faction_name }}</span>
          </div>
          <h1 class="character-hero__name">{{ character.name }}</h1>
          <div class="character-hero__name-en">{{ character.name_en || character.name.toUpperCase() }}</div>
          <div class="character-hero__quote" v-if="character.quote">{{ character.quote }}</div>
          <div class="character-hero__tags">
            <span class="character-hero__tag character-hero__tag--attribute" :class="attrBgClass">
              {{ character.attribute }}
            </span>
            <span class="character-hero__tag character-hero__tag--role">
              {{ character.role_type }}
            </span>
          </div>
          <p class="character-hero__desc">{{ character.story }}</p>
        </div>

        <div class="character-hero__visual">
          <div class="character-hero__img-wrap">
            <img
              v-if="character.portrait"
              :src="character.portrait"
              :alt="character.name"
              class="character-hero__img"
            />
            <div v-else class="character-hero__img-placeholder">
              <span>{{ character.name?.[0] }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="character-hero__footer"></div>
    </section>

    <section class="character-section character-stats">
      <div class="character-section__inner">
        <div class="character-section__header">
          <div class="character-section__badge">PROFILE</div>
          <h2 class="character-section__title">角色档案</h2>
        </div>
        
        <div class="character-stats__grid">
          <div class="character-stat">
            <div class="character-stat__label">阵营</div>
            <div class="character-stat__value">{{ character.faction_name || '未知' }}</div>
          </div>
          <div class="character-stat">
            <div class="character-stat__label">属性</div>
            <div class="character-stat__value" :style="{ color: attrColor }">{{ character.attribute }}</div>
          </div>
          <div class="character-stat">
            <div class="character-stat__label">定位</div>
            <div class="character-stat__value">{{ character.role_type }}</div>
          </div>
          <div class="character-stat">
            <div class="character-stat__label">推荐音擎</div>
            <div class="character-stat__value">{{ character.weapon_rec || '暂无' }}</div>
          </div>
          <div class="character-stat">
            <div class="character-stat__label">出生日期</div>
            <div class="character-stat__value">{{ character.birthday || '暂无' }}</div>
          </div>
          <div class="character-stat">
            <div class="character-stat__label">身高</div>
            <div class="character-stat__value">{{ character.height || '暂无' }}</div>
          </div>
        </div>
      </div>
    </section>

    <section class="character-section character-story">
      <div class="character-section__inner">
        <div class="character-section__header">
          <div class="character-section__badge">STORY</div>
          <h2 class="character-section__title">角色故事</h2>
        </div>
        
        <div class="character-story__content">
          <p>{{ character.story || '暂无故事介绍' }}</p>
        </div>
      </div>
    </section>

    <section class="character-section character-skills">
      <div class="character-section__inner">
        <div class="character-section__header">
          <div class="character-section__badge">SKILLS</div>
          <h2 class="character-section__title">技能介绍</h2>
        </div>
        
        <div class="character-skills__list">
          <div
            v-for="(skill, index) in skillsList"
            :key="index"
            class="character-skill"
          >
            <div class="character-skill__icon">
              <img :src="skill.image" :alt="skill.name" />
            </div>
            <div class="character-skill__content">
              <div class="character-skill__header">
                <span class="character-skill__type">{{ skill.type }}</span>
                <span class="character-skill__name">{{ skill.name }}</span>
              </div>
              <div class="character-skill__desc">{{ skill.desc }}</div>
              <div v-if="skill.key === 'ultimate' && skill.animation" class="character-skill__animation">
                <img :src="skill.animation" :alt="skill.name + '动画'" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="character-section character-weapon">
      <div class="character-section__inner">
        <div class="character-section__header">
          <div class="character-section__badge">WEAPON</div>
          <h2 class="character-section__title">推荐音擎</h2>
        </div>
        
        <div class="character-weapon__card">
          <div class="character-weapon__img">
            <img
              v-if="character.weapon_image || weapon?.image"
              :src="character.weapon_image || weapon.image"
              :alt="weapon?.name || character.weapon_rec"
            />
            <div v-else class="character-weapon__img-placeholder">
              <span>{{ weapon?.name?.[0] || character.weapon_rec?.[0] || 'W' }}</span>
            </div>
          </div>
          <div class="character-weapon__info">
            <div class="character-weapon__name">{{ weapon?.name || character.weapon_rec || '暂无推荐' }}</div>
            <div class="character-weapon__rarity">
              <span v-for="i in (weapon?.rarity || 4)" :key="i" class="character-weapon__star">★</span>
            </div>
            <div class="character-weapon__stats">
              <div class="character-weapon__stat">
                <span class="character-weapon__stat-label">基础攻击</span>
                <span class="character-weapon__stat-value">{{ weapon?.base_atk || 713 }}</span>
              </div>
            </div>
            <div class="character-weapon__desc">{{ weapon?.description || '暂无描述' }}</div>
          </div>
        </div>
      </div>
    </section>

    <section class="character-section character-relations">
      <div class="character-section__inner">
        <div class="character-section__header">
          <div class="character-section__badge">RELATIONS</div>
          <h2 class="character-section__title">阵营伙伴</h2>
        </div>
        
        <div class="character-relations__list">
          <div
            v-for="member in factionMembers"
            :key="member.id"
            class="character-relation"
            :class="{ 'is-active': member.slug === route.params.slug }"
            @click="goToCharacter(member.slug)"
          >
            <div class="character-relation__img">
              <img
                v-if="member.avatar"
                :src="member.avatar"
                :alt="member.name"
              />
              <div v-else class="character-relation__img-placeholder">
                <span>{{ member.name?.[0] }}</span>
              </div>
            </div>
            <div class="character-relation__name">{{ member.name }}</div>
          </div>
        </div>
      </div>
    </section>

    <AppFooter />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import AppNav from '@/components/layout/AppNav.vue';
import AppFooter from '@/components/layout/AppFooter.vue';
import { getCharacter, getCharacters } from '@/api/character';
import { getWeapons } from '@/api/weapon';

const route = useRoute();
const router = useRouter();

const character = ref({
  name: '',
  name_en: '',
  faction_name: '',
  attribute: '',
  role_type: '',
  story: '',
  avatar: '',
  portrait: '',
  weapon_rec: '',
  skills: null,
});

const weapon = ref(null);
const factionMembers = ref([]);

const attrColor = computed(() => {
  const map = {
    '物理': '#ffffff',
    '火': '#ff6600',
    '冰': '#00d0ff',
    '电': '#b040ff',
    '以太': '#00ff88',
    '凛刃': '#88d4ff',
    '风': '#88d4ff',
    '烈霜': '#4dd0e1',
  };
  return map[character.value.attribute] || '#00d0ff';
});

const attrBgClass = computed(() => {
  const map = {
    '物理': 'attr-physical',
    '火': 'attr-fire',
    '冰': 'attr-ice',
    '电': 'attr-thunder',
    '以太': 'attr-ether',
    '凛刃': 'attr-frostblade',
    '风': 'attr-wind',
    '烈霜': 'attr-frost',
  };
  return map[character.value.attribute] || 'attr-ice';
});

const skillsList = computed(() => {
  if (!character.value.skills) {
    return [
      { name: '普通攻击', desc: '基础攻击招式，连续攻击敌人。', type: '普通攻击', key: 'normal' },
      { name: '冲刺攻击', desc: '快速的冲刺闪避；招式发动期间拥有无敌效果。', type: '冲刺攻击', key: 'dodge' },
      { name: '快速支援', desc: '进入战场时即可恢复60闪能。', type: '快速支援', key: 'quick_assist' },
      { name: '特殊技', desc: '消耗能量释放特殊技能。', type: '特殊技', key: 'special' },
      { name: '终结技', desc: '消耗能量释放终极技能，造成巨额伤害。', type: '终结技', key: 'ultimate' },
    ];
  }
  const skills = typeof character.value.skills === 'string' 
    ? JSON.parse(character.value.skills) 
    : character.value.skills;
  
  const typeMap = {
    normal: '普通攻击',
    dodge: '冲刺攻击',
    quick_assist: '快速支援',
    special: '特殊技',
    ultimate: '终结技',
    heavy: '重击',
    chain: '连携技',
    core: '核心技'
  };
  
  const skillOrder = ['normal', 'dodge', 'quick_assist', 'special', 'ultimate', 'heavy', 'chain', 'core'];
  
  return skillOrder
    .filter(key => skills[key])
    .map(key => ({
      ...skills[key],
      key: key,
      type: typeMap[key] || skills[key].type || key
    }));
});

const goToCharacter = (slug) => {
  router.push(`/characters/${slug}`);
};

onMounted(async () => {
  const slug = route.params.slug;
  try {
    const res = await getCharacter(slug);
    character.value = res.data || character.value;
    
    if (character.value.faction_id) {
      const membersRes = await getCharacters({ faction_id: character.value.faction_id, limit: 100 });
      factionMembers.value = membersRes.data?.list || [];
    }
    
    if (character.value.weapon_rec) {
      const weaponsRes = await getWeapons();
      weapon.value = weaponsRes.data?.list?.find(w => w.name === character.value.weapon_rec) || null;
    }
  } catch {
    character.value = {
      name: '安比',
      name_en: 'ANBY',
      faction_name: '狡兔屋',
      attribute: '电',
      role_type: '强攻',
      story: '狡兔屋成员，沉默寡言的剑士。手持长刀，电属性攻击迅猛凌厉。在战斗中以闪电般的速度斩碎敌人的防线，是团队中不可或缺的输出核心。',
      weapon_rec: '星徽引擎',
      avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20girl%20with%20long%20dark%20hair%20holding%20katana%20sword%20electric%20purple%20aura%20cyberpunk%20style%20portrait&image_size=portrait_4_3',
      portrait: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20female%20swordswoman%20full%20body%20dark%20hair%20cyberpunk%20outfit%20electric%20effects%20neon%20city%20background&image_size=portrait_16_9',
      skills: JSON.stringify([
        { name: '雷鸣斩', desc: '快速挥动长刀，释放三道雷电斩击。', type: '普通攻击' },
        { name: '闪电冲刺', desc: '化作闪电向前冲刺，对路径上的敌人造成伤害。', type: '重击' },
        { name: '雷霆万钧', desc: '召唤雷电之力，对范围内敌人造成巨额电属性伤害。', type: '终结技' },
      ]),
    };
    factionMembers.value = [
      { id: 1, name: '安比', slug: 'anby', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20girl%20with%20long%20dark%20hair%20holding%20katana%20sword%20electric%20purple%20aura%20cyberpunk%20style%20portrait&image_size=portrait_4_3' },
      { id: 2, name: '妮可', slug: 'nicole', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20girl%20with%20colorful%20dyed%20hair%20playful%20expression%20business%20suit%20purple%20aura%20cyberpunk%20portrait&image_size=portrait_4_3' },
      { id: 3, name: '比利', slug: 'billy', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20robot%20boy%20twin%20guns%20silver%20metallic%20body%20blue%20lights%20cyberpunk%20portrait&image_size=portrait_4_3' },
    ];
  }
});
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

$accent-pink: #ff6b9d;
$gray-bg: #f8f8f8;
$gray-dark: #1a1a1a;
$gray-mid: #666666;
$gray-light: #e8e8e8;

.character-detail {
  background: $gray-bg;
  min-height: 100vh;
}

.character-hero {
  position: relative;
  min-height: 100vh;
  background: #ffffff;
  overflow: hidden;

  &__content {
    position: relative;
    z-index: 2;
    max-width: 1600px;
    margin: 0 auto;
    padding: 4rem 2rem;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 2rem;
    min-height: calc(100vh - #{$nav-height});
    padding-top: calc(#{$nav-height} + 4rem);

    @media (max-width: 900px) {
      flex-direction: column;
      align-items: center;
      text-align: center;
    }
  }

  &__info {
    flex: 1;
    max-width: 500px;
  }

  &__faction {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 1rem;

    &-icon {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: #fff;
      border: 1px solid $gray-light;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.7rem;
      font-weight: 700;
      color: $gray-dark;
    }

    &-name {
      font-size: 0.8rem;
      font-weight: 600;
      color: $accent-pink;
      letter-spacing: 0.05em;
    }
  }

  &__name {
    font-family: $font-display;
    font-size: 3.5rem;
    font-weight: 900;
    color: $gray-dark;
    letter-spacing: 0.02em;
    margin-bottom: 0.25rem;

    @media (max-width: 768px) {
      font-size: 2.5rem;
    }
  }

  &__name-en {
    font-family: $font-display;
    font-size: 1.3rem;
    font-weight: 700;
    color: $gray-mid;
    letter-spacing: 0.2em;
    margin-bottom: 1.2rem;
  }

  &__quote {
    font-size: 0.9rem;
    color: $gray-mid;
    font-style: italic;
    line-height: 1.8;
    margin-bottom: 1.2rem;
    padding-left: 1rem;
    border-left: 2px solid $accent-pink;
    max-width: 400px;
  }

  &__tags {
    display: flex;
    gap: 0.75rem;
    margin-bottom: 1.5rem;
    flex-wrap: wrap;

    @media (max-width: 900px) {
      justify-content: center;
    }
  }

  &__tag {
    padding: 0.35rem 1rem;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.05em;
    border: 1px solid $gray-light;
    background: rgba(255,255,255,0.8);

    &--attribute {
      &.attr-physical { background: rgba(50,50,50,0.1); color: #333; border-color: rgba(50,50,50,0.3); }
      &.attr-fire { background: rgba(255,102,0,0.1); color: #cc5500; border-color: rgba(255,102,0,0.3); }
      &.attr-ice { background: rgba(0,150,200,0.1); color: #0088aa; border-color: rgba(0,150,200,0.3); }
      &.attr-thunder { background: rgba(150,50,200,0.1); color: #8833aa; border-color: rgba(150,50,200,0.3); }
      &.attr-ether { background: rgba(0,180,100,0.1); color: #00aa55; border-color: rgba(0,180,100,0.3); }
      &.attr-frostblade { background: rgba(136,212,255,0.1); color: #0088cc; border-color: rgba(136,212,255,0.3); }
    }

    &--role {
      background: rgba($accent-pink, 0.1);
      color: $accent-pink;
      border-color: rgba($accent-pink, 0.3);
    }
  }

  &__desc {
    font-size: 1rem;
    color: $gray-mid;
    line-height: 1.8;
    max-width: 450px;
  }

  &__visual {
    position: relative;
    flex: 1;
    max-width: 60%;
    height: 85vh;

    @media (max-width: 900px) {
      max-width: 100%;
      height: 55vh;
      order: -1;
    }
  }

  &__img-wrap {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: flex-end;
    justify-content: center;
  }

  &__img {
    max-height: 100%;
    object-fit: contain;
  }

  &__img-placeholder {
    width: 300px;
    height: 500px;
    background: $gray-light;
    display: flex;
    align-items: center;
    justify-content: center;
    span {
      font-family: $font-display;
      font-size: 6rem;
      color: rgba($gray-dark, 0.1);
    }
  }

  &__footer {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: $accent-pink;
  }
}

.character-section {
  padding: 4rem 0;

  &__inner {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem;
  }

  &__header {
    margin-bottom: 2rem;
  }

  &__badge {
    font-size: 0.7rem;
    font-weight: 600;
    color: $accent-pink;
    letter-spacing: 0.15em;
    margin-bottom: 0.5rem;
  }

  &__title {
    font-family: $font-display;
    font-size: 2rem;
    font-weight: 900;
    color: $gray-dark;
  }
}

.character-stats__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1.5rem;
}

.character-stat {
  padding: 1.5rem;
  background: rgba(255,255,255,0.8);
  border: 1px solid $gray-light;

  &__label {
    font-size: 0.7rem;
    color: $gray-mid;
    letter-spacing: 0.1em;
    margin-bottom: 0.5rem;
  }

  &__value {
    font-family: $font-display;
    font-size: 1.2rem;
    font-weight: 700;
    color: $gray-dark;
  }
}

.character-story__content {
  padding: 2rem;
  background: rgba(255,255,255,0.8);
  border: 1px solid $gray-light;

  p {
    font-size: 0.95rem;
    color: $gray-mid;
    line-height: 1.9;
  }
}

.character-skills__list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.character-skill {
  display: flex;
  gap: 1.5rem;
  padding: 1.5rem;
  background: rgba(255,255,255,0.8);
  border: 1px solid $gray-light;
  transition: all 0.3s;

  &:hover {
    border-color: rgba($accent-pink, 0.3);
    background: rgba(255,255,255,1);
  }

  &__icon {
    width: 50px;
    height: 50px;
    background: rgba($gray-dark, 0.05);
    border: 1px solid $gray-light;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    border-radius: 8px;

    img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }

    span {
      font-family: $font-display;
      font-size: 1.3rem;
      font-weight: 900;
      color: $gray-dark;
    }
  }

  &__content {
    flex: 1;
  }

  &__header {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 0.5rem;
  }

  &__type {
    font-size: 0.65rem;
    font-weight: 600;
    color: $accent-pink;
    letter-spacing: 0.05em;
    padding: 0.15rem 0.5rem;
    background: rgba($accent-pink, 0.08);
    border-radius: 4px;
  }

  &__name {
    font-family: $font-display;
    font-size: 1.1rem;
    font-weight: 700;
    color: $gray-dark;
  }

  &__desc {
    font-size: 0.85rem;
    color: $gray-mid;
    line-height: 1.6;
    margin-bottom: 0.75rem;
  }

  &__animation {
    margin-top: 0.5rem;
    border-radius: 8px;
    overflow: hidden;
    border: 1px solid $gray-light;

    img {
      width: 100%;
      max-height: 300px;
      object-fit: contain;
      display: block;
    }
  }
}

.character-relations__list {
  display: flex;
  gap: 1.5rem;
  overflow-x: auto;
  padding: 1rem 0;

  &::-webkit-scrollbar { height: 4px; }
  &::-webkit-scrollbar-thumb { background: $accent-pink; }
}

.character-relation {
  flex-shrink: 0;
  width: 110px;
  cursor: pointer;
  transition: all 0.3s;
  border: 2px solid transparent;
  border-radius: 12px;
  overflow: hidden;

  &:hover {
    transform: translateY(-4px);
    border-color: rgba($accent-pink, 0.3);
    box-shadow: 0 8px 24px rgba($accent-pink, 0.1);
  }

  &.is-active {
    border-color: $accent-pink;
    box-shadow: 0 8px 24px rgba($accent-pink, 0.15);
  }

  &__img {
    width: 110px;
    height: 130px;
    background: $gray-light;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 0.5rem;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  &__img-placeholder {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;

    span {
      font-family: $font-display;
      font-size: 2rem;
      color: rgba($gray-dark, 0.2);
    }
  }

  &__name {
    font-size: 0.85rem;
    font-weight: 600;
    color: $gray-dark;
    text-align: center;
    padding-bottom: 0.5rem;
  }
}

.character-weapon__card {
  display: flex;
  gap: 3rem;
  padding: 2rem;
  background: rgba(255,255,255,0.8);
  border: 1px solid $gray-light;
  border-radius: 16px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
  }
}

.character-weapon__img {
  width: 220px;
  height: 220px;
  background: linear-gradient(135deg, rgba($gray-light,0.5) 0%, rgba($gray-light,0.8) 100%);
  border: 1px solid rgba($gray-dark, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba($gray-dark, 0.08);

  img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
    filter: drop-shadow(0 4px 12px rgba($gray-dark, 0.15));
  }
}

.character-weapon__img-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;

  span {
    font-family: $font-display;
    font-size: 3rem;
    color: rgba($gray-dark, 0.2);
  }
}

.character-weapon__info {
  flex: 1;
}

.character-weapon__name {
  font-family: $font-display;
  font-size: 1.5rem;
  font-weight: 900;
  color: $gray-dark;
  margin-bottom: 0.5rem;
}

.character-weapon__rarity {
  margin-bottom: 1rem;
}

.character-weapon__star {
  color: #cccccc;
  font-size: 1rem;

  &.active {
    color: $accent-pink;
  }
}

.character-weapon__stats {
  margin-bottom: 1rem;
}

.character-weapon__stat {
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 0;
  border-bottom: 1px solid $gray-light;
}

.character-weapon__stat-label {
  font-size: 0.8rem;
  color: $gray-mid;
}

.character-weapon__stat-value {
  font-family: $font-number;
  font-size: 0.9rem;
  font-weight: 700;
  color: $gray-dark;
}

.character-weapon__desc {
  font-size: 0.85rem;
  color: $gray-mid;
  line-height: 1.6;
}
</style>