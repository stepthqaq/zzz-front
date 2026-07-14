<template>
  <div class="home">
    <AppNav />

    <section class="hero">
      <HeroCarousel />
    </section>

    <VersionBanner />

    <section class="world section">
      <div class="world__grid">
        <div class="world__img-col">
          <div class="world__img">
            <div class="world__img-glow"></div>
          </div>
          <div class="world__img-label">NEW ELYSIUM</div>
        </div>
        <div class="world__text-col">
          <div class="world__badge">WORLD VIEW</div>
          <h2 class="world__title">新艾利都</h2>
          <p v-for="(p, i) in worldTexts" :key="i" class="world__p">
            {{ p }}
          </p>
          <button class="world__btn">
            <span>探索世界</span>
            <svg viewBox="0 0 24 24" class="world__btn-icon">
              <path d="M9 5l7 7-7 7" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>
            </svg>
          </button>
        </div>
      </div>
    </section>

    <section class="characters-section section">
      <div class="characters-section__header">
        <div class="characters-section__badge">AGENTS</div>
        <h2 class="characters-section__title">代理人</h2>
        <router-link to="/characters" class="characters-section__more">
          查看全部
          <svg viewBox="0 0 24 24" class="characters-section__more-icon">
            <path d="M9 5l7 7-7 7" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>
          </svg>
        </router-link>
      </div>
      <div class="characters-section__scroll">
        <CharacterCard
          v-for="char in featuredChars"
          :key="char.id"
          :character="char"
          @click="openCharModal(char)"
        />
      </div>
    </section>

    <FactionCollage :factions="factions" />

    <section class="news-section section">
      <div class="news-section__header">
        <div class="news-section__badge">NEWS</div>
        <h2 class="news-section__title">最新资讯</h2>
        <router-link to="/news" class="news-section__more">
          更多资讯
          <svg viewBox="0 0 24 24" class="news-section__more-icon">
            <path d="M9 5l7 7-7 7" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>
          </svg>
        </router-link>
      </div>
      <NewsSection :headline="headline" :news-list="newsList" />
    </section>

    <section class="download-section">
      <div class="download-section__bg"></div>
      <div class="download-section__bg-overlay"></div>
      <div class="download-section__inner">
        <div class="download-section__content">
          <h2 class="download-section__title">立即下载</h2>
          <p class="download-section__desc">加入新艾利都，开启你的冒险之旅</p>
          <div class="download-section__count">
            <span class="download-section__count-num">200万+</span>
            <span class="download-section__count-label">玩家已下载</span>
          </div>
        </div>
        <div class="download-section__actions">
          <a href="https://download.mihoyo.com/zzz/android/latest" target="_blank" class="download-section__btn download-section__btn--primary">
            <svg viewBox="0 0 20 20" class="download-section__btn-icon">
              <path d="M10 12a2 2 0 100-4 2 2 0 000 4zm-6 6a6 6 0 0112 0H4zM14 6a4 4 0 11-8 0 4 4 0 018 0z" fill="currentColor"/>
            </svg>
            安卓下载
          </a>
          <a href="https://apps.apple.com/cn/app/id6448017033" target="_blank" class="download-section__btn download-section__btn--secondary">
            <svg viewBox="0 0 20 20" class="download-section__btn-icon">
              <path d="M10 12a2 2 0 100-4 2 2 0 000 4zm-6 6a6 6 0 0112 0H4zM14 6a4 4 0 11-8 0 4 4 0 018 0z" fill="currentColor"/>
            </svg>
            iOS下载
          </a>
          <a href="https://download.mihoyo.com/zzz/pc/latest" target="_blank" class="download-section__btn download-section__btn--ghost">
            <svg viewBox="0 0 20 20" class="download-section__btn-icon">
              <path d="M10 12a2 2 0 100-4 2 2 0 000 4zm-6 6a6 6 0 0112 0H4zM14 6a4 4 0 11-8 0 4 4 0 018 0z" fill="currentColor"/>
            </svg>
            PC下载
          </a>
        </div>
      </div>
    </section>

    <AppFooter />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import AppNav from '@/components/layout/AppNav.vue';
import AppFooter from '@/components/layout/AppFooter.vue';
import HeroCarousel from '@/components/home/HeroCarousel.vue';
import VersionBanner from '@/components/home/VersionBanner.vue';
import CharacterCard from '@/components/character/CharacterCard.vue';
import FactionCollage from '@/components/home/FactionCollage.vue';
import NewsSection from '@/components/home/NewsSection.vue';
import { getCharacters } from '@/api/character';
import { getFactions } from '@/api/faction';
import { getNewsList } from '@/api/news';

const featuredChars = ref([]);
const factions = ref([]);
const headline = ref(null);
const newsList = ref([]);

const worldTexts = [
  '新艾利都，一座被「空洞」侵蚀后重建的超大型都市。',
  '在这里，「绳匠」们游走在危险与机遇之间，',
  '以独特的战斗风格，守护这座霓虹闪烁的不夜城。',
];

onMounted(async () => {
  try {
    const [charRes, facRes, newsRes] = await Promise.all([
      getCharacters({ featured: 1, limit: 8 }),
      getFactions(),
      getNewsList({ limit: 4 }),
    ]);
    featuredChars.value = charRes.data?.list || [];
    factions.value = facRes.data?.list || [];
    const allNews = newsRes.data?.list || [];
    headline.value = allNews.find(n => n.is_headline) || allNews[0] || null;
    newsList.value = allNews.filter(n => n.id !== headline.value?.id).slice(0, 3);
  } catch {
    featuredChars.value = [
      { id: 1, name: '安比', slug: 'anby', name_en: 'ANBY', faction_name: '狡兔屋', attribute: '电', role_type: '强攻', story: '狡兔屋成员，沉默寡言的剑士。手持长刀，电属性攻击迅猛凌厉。', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20girl%20with%20long%20dark%20hair%20holding%20katana%20sword%20electric%20purple%20aura%20cyberpunk%20style%20portrait&image_size=portrait_4_3', portrait: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20female%20swordswoman%20full%20body%20dark%20hair%20cyberpunk%20outfit%20electric%20effects%20neon%20city%20background&image_size=portrait_16_9' },
      { id: 2, name: '妮可', slug: 'nicole', name_en: 'NICOLE', faction_name: '狡兔屋', attribute: '以太', role_type: '支援', story: '狡兔屋老大，精明能干的商人。擅长以太属性支援与资源调配。', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20girl%20with%20colorful%20dyed%20hair%20playful%20expression%20business%20suit%20purple%20aura%20cyberpunk%20portrait&image_size=portrait_4_3', portrait: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20female%20businesswoman%20full%20body%20colorful%20hair%20purple%20magic%20effects%20neon%20city%20cyberpunk&image_size=portrait_16_9' },
      { id: 3, name: '艾莲', slug: 'ellen', name_en: 'ELLEN', faction_name: '维多利亚家政', attribute: '冰', role_type: '强攻', story: '维多利亚家政的王牌，冰属性鲨鱼女仆，战斗优雅致命。', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20maid%20girl%20with%20white%20hair%20shark%20teeth%20smile%20ice%20blue%20aura%20elegant%20portrait&image_size=portrait_4_3', portrait: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20maid%20girl%20full%20body%20white%20hair%20ice%20effects%20elegant%20dress%20neon%20city%20background&image_size=portrait_16_9' },
      { id: 4, name: '本', slug: 'ben', name_en: 'BEN', faction_name: '白祇重工', attribute: '火', role_type: '防护', story: '白祇重工的防护型代理人，火焰属性，坚如磐石。', avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20male%20mechanical%20engineer%20strong%20build%20fire%20orange%20aura%20industrial%20style%20portrait&image_size=portrait_4_3', portrait: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=anime%20male%20engineer%20full%20body%20mechanical%20armor%20fire%20effects%20industrial%20factory%20background&image_size=portrait_16_9' },
    ];
    factions.value = [
      { id: 1, name: '狡兔屋', slug: 'cunning-hares', description: '新艾利都的「灰色」代理人，游走在规则边缘。' },
      { id: 2, name: '白祇重工', slug: 'belobog-industries', description: '重工制造与空洞探索的专业团队。' },
      { id: 3, name: '维多利亚家政', slug: 'victoria-housekeeping', description: '高端家政服务，战斗同样专业。' },
    ];
  }
});
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.home { background: $bg-primary; }

.hero {
  position: relative;
  width: 100%;
}

.world__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}

.world__img-col {
  position: relative;
}

.world__img {
  position: relative;
  aspect-ratio: 4/3;
  background: linear-gradient(135deg, rgba($neon-blue, 0.2), rgba($neon-purple, 0.2));
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: repeating-linear-gradient(
      0deg,
      transparent,
      transparent 2px,
      rgba(0, 0, 0, 0.1) 2px,
      rgba(0, 0, 0, 0.1) 4px
    );
    z-index: 2;
    pointer-events: none;
  }
}

.world__img-glow {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 50%;
  background: radial-gradient(ellipse at center bottom, rgba($neon-blue, 0.4) 0%, rgba($neon-purple, 0.2) 50%, transparent 80%);
  filter: blur(30px);
}

.world__img-label {
  position: absolute;
  bottom: -2rem;
  right: 0;
  font-family: $font-display;
  font-size: 2rem;
  font-weight: 900;
  color: rgba($text-primary, 0.05);
  letter-spacing: 0.1em;
}

.world__text-col {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.world__badge {
  font-size: 0.7rem;
  font-weight: 600;
  color: $neon-blue;
  letter-spacing: 0.15em;
}

.world__title {
  font-family: $font-display;
  font-size: 2.5rem;
  font-weight: 900;
  color: $text-primary;
  letter-spacing: 0.02em;
}

.world__p {
  color: $text-muted;
  line-height: 1.8;
}

.world__btn {
  align-self: flex-start;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: transparent;
  border: 1px solid rgba($text-primary, 0.3);
  color: $text-primary;
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0.05em;
  cursor: pointer;
  transition: all 0.3s;

  &:hover {
    border-color: $neon-blue;
    color: $neon-blue;
    box-shadow: 0 0 20px rgba($neon-blue, 0.3);
  }
}

.world__btn-icon {
  width: 16px;
  height: 16px;
}

.characters-section__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 2rem;
}

.characters-section__badge {
  font-size: 0.7rem;
  font-weight: 600;
  color: $neon-pink;
  letter-spacing: 0.15em;
}

.characters-section__title {
  font-family: $font-display;
  font-size: 2rem;
  font-weight: 900;
  color: $text-primary;
}

.characters-section__more {
  display: flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.85rem;
  color: $text-muted;
  transition: color 0.3s;

  &:hover {
    color: $neon-blue;
  }
}

.characters-section__more-icon {
  width: 16px;
  height: 16px;
}

.characters-section__scroll {
  display: flex;
  gap: 1.5rem;
  overflow-x: auto;
  padding: 2rem 0;
  scroll-snap-type: x mandatory;

  &::-webkit-scrollbar { height: 4px; }
  &::-webkit-scrollbar-thumb { background: $neon-blue; }
}

.news-section__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 2rem;
}

.news-section__badge {
  font-size: 0.7rem;
  font-weight: 600;
  color: $neon-purple;
  letter-spacing: 0.15em;
}

.news-section__title {
  font-family: $font-display;
  font-size: 2rem;
  font-weight: 900;
  color: $text-primary;
}

.news-section__more {
  display: flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.85rem;
  color: $text-muted;
  transition: color 0.3s;

  &:hover {
    color: $neon-blue;
  }
}

.news-section__more-icon {
  width: 16px;
  height: 16px;
}

.download-section {
  position: relative;
  padding: 4rem 2rem;
  overflow: hidden;

  &__bg {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba($neon-blue, 0.1) 0%, rgba($neon-purple, 0.1) 100%);
  }

  &__bg-overlay {
    position: absolute;
    inset: 0;
    background: rgba($bg-primary, 0.95);
  }

  &__inner {
    position: relative;
    z-index: 1;
    max-width: 1200px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2rem;

    @media (max-width: 900px) {
      flex-direction: column;
      text-align: center;
    }
  }

  &__content {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  &__title {
    font-family: $font-display;
    font-size: 2.5rem;
    font-weight: 900;
    color: $text-primary;
    letter-spacing: 0.02em;
  }

  &__desc {
    font-size: 0.95rem;
    color: $text-muted;
  }

  &__count {
    display: flex;
    align-items: baseline;
    gap: 0.5rem;
    margin-top: 0.5rem;
  }

  &__count-num {
    font-family: $font-display;
    font-size: 1.5rem;
    font-weight: 900;
    color: $neon-blue;
  }

  &__count-label {
    font-size: 0.8rem;
    color: $text-muted;
  }

  &__actions {
    display: flex;
    gap: 0.75rem;
    flex-wrap: wrap;

    @media (max-width: 900px) {
      justify-content: center;
    }
  }

  &__btn {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.85rem 1.5rem;
    font-size: 0.85rem;
    font-weight: 700;
    letter-spacing: 0.05em;
    cursor: pointer;
    transition: all 0.3s;
    border: none;

    &--primary {
      background: linear-gradient(135deg, $neon-blue 0%, $neon-purple 100%);
      color: #000;
      box-shadow: $shadow-neon-blue;

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 0 30px rgba($neon-blue, 0.6);
      }
    }

    &--secondary {
      background: rgba($text-primary, 0.1);
      color: $text-primary;
      border: 1px solid rgba($text-primary, 0.3);

      &:hover {
        border-color: $neon-blue;
        color: $neon-blue;
        box-shadow: 0 0 20px rgba($neon-blue, 0.3);
      }
    }

    &--ghost {
      background: transparent;
      color: $text-muted;
      border: 1px solid rgba($text-primary, 0.2);

      &:hover {
        border-color: $text-primary;
        color: $text-primary;
      }
    }
  }

  &__btn-icon {
    width: 16px;
    height: 16px;
  }
}
</style>