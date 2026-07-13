<template>
  <div class="character-detail">
    <AppNav />

    <section class="character-hero">
      <div class="character-hero__bg" :style="{ background: bgGradient }"></div>
      <div class="character-hero__bg-overlay"></div>
      
      <div class="character-hero__content">
        <div class="character-hero__info">
          <div class="character-hero__faction">{{ character.faction_name }}</div>
          <h1 class="character-hero__name">{{ character.name }}</h1>
          <div class="character-hero__name-en">{{ character.name_en || character.name.toUpperCase() }}</div>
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
          <div class="character-hero__glow"></div>
        </div>
      </div>

      <div class="character-hero__decoration">
        <div class="character-hero__deco-circle"></div>
        <div class="character-hero__deco-triangle"></div>
        <div class="character-hero__deco-rect"></div>
      </div>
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
            v-for="(skill, index) in skills"
            :key="index"
            class="character-skill"
          >
            <div class="character-skill__icon">
              <span>{{ index + 1 }}</span>
            </div>
            <div class="character-skill__content">
              <div class="character-skill__name">{{ skill.name }}</div>
              <div class="character-skill__desc">{{ skill.desc }}</div>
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
              v-if="weapon?.image"
              :src="weapon.image"
              :alt="weapon.name"
            />
            <div v-else class="character-weapon__img-placeholder">
              <span>{{ weapon?.name?.[0] || 'W' }}</span>
            </div>
          </div>
          <div class="character-weapon__info">
            <div class="character-weapon__name">{{ weapon?.name || '暂无推荐' }}</div>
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
  };
  return map[character.value.attribute] || 'attr-ice';
});

const bgGradient = computed(() => {
  const colors = {
    '物理': ['#202030', '#101020'],
    '火': ['#301010', '#20100a'],
    '冰': ['#102030', '#0a1a28'],
    '电': ['#201030', '#1a0a28'],
    '以太': ['#103020', '#0a2018'],
  };
  const [c1, c2] = colors[character.value.attribute] || ['#101020', '#0a0a18'];
  return `linear-gradient(180deg, ${c1} 0%, ${c2} 100%)`;
});

const skills = computed(() => {
  if (!character.value.skills) {
    return [
      { name: '普通攻击', desc: '基础攻击招式，连续攻击敌人。' },
      { name: '特殊技能', desc: '蓄力后释放强力攻击，造成范围伤害。' },
      { name: '终结技', desc: '消耗能量释放终极技能，造成巨额伤害。' },
    ];
  }
  return typeof character.value.skills === 'string' 
    ? JSON.parse(character.value.skills) 
    : character.value.skills;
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
      const membersRes = await getCharacters({ faction_id: character.value.faction_id });
      factionMembers.value = membersRes.data?.list || [];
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
        { name: '雷鸣斩', desc: '快速挥动长刀，释放三道雷电斩击。' },
        { name: '闪电冲刺', desc: '化作闪电向前冲刺，对路径上的敌人造成伤害。' },
        { name: '雷霆万钧', desc: '召唤雷电之力，对范围内敌人造成巨额电属性伤害。' },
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
  overflow: hidden;
  padding-top: $nav-height;

  &__bg {
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, #ffffff 0%, #f0f0f0 50%, #ffffff 100%);
  }

  &__bg-overlay {
    position: absolute;
    inset: 0;
    background: 
      linear-gradient(180deg, rgba(255,255,255, 0.9) 0%, transparent 30%),
      linear-gradient(90deg, rgba(255,255,255, 0.95) 0%, transparent 40%);
  }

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
    font-size: 0.75rem;
    font-weight: 500;
    color: $accent-pink;
    letter-spacing: 0.15em;
    margin-bottom: 0.5rem;
  }

  &__name {
    font-family: $font-display;
    font-size: 3rem;
    font-weight: 900;
    color: $gray-dark;
    letter-spacing: 0.02em;
    margin-bottom: 0.25rem;
  }

  &__name-en {
    font-family: $font-display;
    font-size: 1.2rem;
    font-weight: 700;
    color: $gray-mid;
    letter-spacing: 0.2em;
    margin-bottom: 1rem;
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
    }

    &--role {
      background: rgba($accent-pink, 0.1);
      color: $accent-pink;
      border-color: rgba($accent-pink, 0.3);
    }
  }

  &__desc {
    font-size: 0.95rem;
    color: $gray-mid;
    line-height: 1.8;
    max-width: 450px;
  }

  &__visual {
    position: relative;
    flex: 1;
    max-width: 60%;
    height: 80vh;

    @media (max-width: 900px) {
      max-width: 100%;
      height: 50vh;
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

  &__glow {
    display: none;
  }

  &__decoration {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }

  &__deco-circle {
    position: absolute;
    width: 600px;
    height: 600px;
    top: -200px;
    right: -50px;
    background: radial-gradient(circle, rgba($accent-pink, 0.05) 0%, transparent 70%);
    border-radius: 50%;
  }

  &__deco-triangle {
    position: absolute;
    width: 0;
    height: 0;
    bottom: 0;
    left: 0;
    border-left: 200px solid $accent-pink;
    border-bottom: 150px solid $accent-pink;
    border-right: 200px solid transparent;
    border-top: 150px solid transparent;
    opacity: 0.08;
  }

  &__deco-rect {
    position: absolute;
    top: 20%;
    left: 10%;
    width: 80px;
    height: 80px;
    background: rgba($gray-dark, 0.03);
    border: 1px solid rgba($gray-dark, 0.05);
    transform: rotate(45deg);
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
    width: 48px;
    height: 48px;
    background: rgba($gray-dark, 0.05);
    border: 1px solid $gray-light;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;

    span {
      font-family: $font-display;
      font-size: 1.2rem;
      font-weight: 900;
      color: $gray-dark;
    }
  }

  &__content {
    flex: 1;
  }

  &__name {
    font-family: $font-display;
    font-size: 1.1rem;
    font-weight: 700;
    color: $gray-dark;
    margin-bottom: 0.25rem;
  }

  &__desc {
    font-size: 0.85rem;
    color: $gray-mid;
    line-height: 1.6;
  }
}

.character-weapon__card {
  display: flex;
  gap: 2rem;
  padding: 2rem;
  background: rgba(255,255,255,0.8);
  border: 1px solid $gray-light;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
  }
}

.character-weapon__img {
  width: 150px;
  height: 150px;
  background: $gray-light;
  border: 1px solid rgba($gray-dark, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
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
  width: 100px;
  cursor: pointer;
  transition: transform 0.3s;

  &:hover {
    transform: translateY(-4px);
  }

  &__img {
    width: 100px;
    height: 120px;
    background: $gray-light;
    border: 1px solid rgba($gray-dark, 0.1);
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
  }
}
</style>