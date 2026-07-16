<template>
  <div class="home">
    <AppNav />

    <section class="hero">
      <div class="hero__glitch-overlay"></div>
      <div class="hero__scanlines"></div>
      <div class="hero__vignette"></div>
      <HeroCarousel />
    </section>

    <section class="world section">
      <div class="world__grid">
        <div class="world__img-col">
          <div class="world__img-container">
            <div class="world__img-glitch">
              <div class="world__img" style="background-image: url('https://fastcdn.mihoyo.com/content-v2/nap/102198/5b9694391a83cba8a7bcbb8632c80dda_3178615340270331633.png'); background-size: cover; background-position: center;">
                <div class="world__img-glow"></div>
              </div>
            </div>
            <div class="world__img-border"></div>
            <div class="world__img-scanlines"></div>
          </div>
          <div class="world__img-label">NEW ELYSIUM</div>
        </div>
        <div class="world__text-col">
          <div class="world__badge glitch-text">WORLD VIEW</div>
          <h2 class="world__title">新艾利都</h2>
          <div class="world__text-glitch">
            <p v-for="(p, i) in worldTexts" :key="i" class="world__p">
              {{ p }}
            </p>
          </div>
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
        <div class="characters-section__badge glitch-text">AGENTS</div>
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
        <div class="news-section__badge glitch-text">NEWS</div>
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
      <div class="download-section__scanlines"></div>
      <div class="download-section__inner">
        <div class="download-section__content">
          <div class="download-section__badge glitch-text">NOW PLAYING</div>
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

.home { 
  background: $bg-primary; 
  min-height: 100vh;
}

@keyframes glitch {
  0%, 90%, 100% { transform: translate(0); }
  92% { transform: translate(-2px, 1px); }
  94% { transform: translate(2px, -1px); }
  96% { transform: translate(-1px, -1px); }
  98% { transform: translate(1px, 1px); }
}

@keyframes scanline {
  0% { transform: translateY(-100%); }
  100% { transform: translateY(100vh); }
}

@keyframes flicker {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.8; }
  52% { opacity: 1; }
  54% { opacity: 0.6; }
  56% { opacity: 1; }
}

@keyframes rgb-split {
  0%, 100% { 
    text-shadow: -1px 0 $neon-pink, 1px 0 $neon-blue;
  }
  50% { 
    text-shadow: 1px 0 $neon-pink, -1px 0 $neon-blue;
  }
}

.hero {
  position: relative;
  width: 100%;
  overflow: hidden;

  &__glitch-overlay {
    position: absolute;
    inset: 0;
    background: repeating-linear-gradient(
      0deg,
      transparent,
      transparent 2px,
      rgba(0, 255, 255, 0.03) 2px,
      rgba(0, 255, 255, 0.03) 4px
    );
    z-index: 10;
    pointer-events: none;
    animation: flicker 4s infinite;
  }

  &__scanlines {
    position: absolute;
    inset: 0;
    background: linear-gradient(
      to bottom,
      transparent 50%,
      rgba(0, 0, 0, 0.1) 50%
    );
    background-size: 100% 4px;
    z-index: 11;
    pointer-events: none;
  }

  &__vignette {
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse at center, transparent 60%, rgba(0, 0, 0, 0.6) 100%);
    z-index: 12;
    pointer-events: none;
  }

  &__tape-label {
    position: absolute;
    top: 2rem;
    left: 2rem;
    z-index: 13;
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 0.5rem 1rem;
    background: rgba(0, 0, 0, 0.7);
    border: 1px solid rgba(0, 255, 0, 0.5);
    font-family: 'Courier New', monospace;
    font-size: 0.75rem;
    letter-spacing: 0.1em;

    &-text {
      color: #0f0;
    }

    &-status {
      padding: 0.2rem 0.4rem;
      background: #f00;
      color: #fff;
      font-weight: bold;
      animation: flicker 1s infinite;
    }
  }
}

.glitch-text {
  animation: rgb-split 3s infinite;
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

.world__img-container {
  position: relative;
  border: 4px solid $neon-blue;
  box-shadow: 
    0 0 20px rgba($neon-blue, 0.3),
    inset 0 0 20px rgba($neon-blue, 0.1);
  overflow: hidden;
}

.world__img-glitch {
  position: relative;
  animation: glitch 8s infinite;
}

.world__img {
  position: relative;
  aspect-ratio: 4/3;
  background: linear-gradient(135deg, rgba($neon-blue, 0.3), rgba($neon-pink, 0.3), rgba($neon-purple, 0.2));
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

.world__img-border {
  position: absolute;
  inset: -8px;
  border: 2px solid rgba($neon-pink, 0.5);
  pointer-events: none;
  z-index: 5;
}

.world__img-scanlines {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom,
    transparent 50%,
    rgba(0, 0, 0, 0.05) 50%
  );
  background-size: 100% 4px;
  z-index: 6;
  pointer-events: none;
}

.world__img-glow {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 60%;
  background: radial-gradient(ellipse at center bottom, rgba($neon-blue, 0.5) 0%, rgba($neon-pink, 0.3) 40%, rgba($neon-purple, 0.2) 70%, transparent 100%);
  filter: blur(40px);
}

.world__img-label {
  position: absolute;
  bottom: -3rem;
  right: 0;
  font-family: $font-display;
  font-size: 2.5rem;
  font-weight: 900;
  color: rgba($text-primary, 0.05);
  letter-spacing: 0.15em;
  text-transform: uppercase;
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
  letter-spacing: 0.2em;
  text-transform: uppercase;
}

.world__title {
  font-family: $font-display;
  font-size: 3rem;
  font-weight: 900;
  color: $text-primary;
  letter-spacing: 0.02em;
  text-shadow: 
    0 0 10px rgba($neon-blue, 0.5),
    0 0 30px rgba($neon-blue, 0.3);
}

.world__text-glitch {
  animation: glitch 10s infinite;
}

.world__p {
  color: $text-muted;
  line-height: 1.8;
  font-size: 1.05rem;
}

.world__btn {
  align-self: flex-start;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.85rem 1.75rem;
  background: transparent;
  border: 2px solid $neon-blue;
  color: $neon-blue;
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.3s;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, transparent, rgba($neon-blue, 0.2), transparent);
    transform: translateX(-100%);
    transition: transform 0.5s;
  }

  &:hover {
    border-color: $neon-pink;
    color: $neon-pink;
    box-shadow: 
      0 0 20px rgba($neon-pink, 0.4),
      0 0 40px rgba($neon-pink, 0.2);
    transform: translateY(-2px);

    &::before {
      transform: translateX(100%);
    }
  }
}

.world__btn-icon {
  width: 18px;
  height: 18px;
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
  letter-spacing: 0.2em;
  text-transform: uppercase;
}

.characters-section__title {
  font-family: $font-display;
  font-size: 2.2rem;
  font-weight: 900;
  color: $text-primary;
  text-shadow: 0 0 20px rgba($neon-pink, 0.3);
}

.characters-section__more {
  display: flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.85rem;
  color: $text-muted;
  transition: all 0.3s;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: -4px;
    left: 0;
    width: 0;
    height: 2px;
    background: $neon-blue;
    transition: width 0.3s;
  }

  &:hover {
    color: $neon-blue;

    &::after {
      width: 100%;
    }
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

  &::-webkit-scrollbar { 
    height: 6px; 
  }
  &::-webkit-scrollbar-track {
    background: rgba($text-primary, 0.1);
    border-radius: 3px;
  }
  &::-webkit-scrollbar-thumb { 
    background: linear-gradient(90deg, $neon-blue, $neon-pink); 
    border-radius: 3px;
  }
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
  letter-spacing: 0.2em;
  text-transform: uppercase;
}

.news-section__title {
  font-family: $font-display;
  font-size: 2.2rem;
  font-weight: 900;
  color: $text-primary;
  text-shadow: 0 0 20px rgba($neon-purple, 0.3);
}

.news-section__more {
  display: flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.85rem;
  color: $text-muted;
  transition: all 0.3s;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: -4px;
    left: 0;
    width: 0;
    height: 2px;
    background: $neon-purple;
    transition: width 0.3s;
  }

  &:hover {
    color: $neon-purple;

    &::after {
      width: 100%;
    }
  }
}

.news-section__more-icon {
  width: 16px;
  height: 16px;
}

.download-section {
  position: relative;
  padding: 5rem 2rem;
  overflow: hidden;
  background: linear-gradient(135deg, rgba($neon-blue, 0.15) 0%, rgba($neon-purple, 0.1) 50%, rgba($neon-pink, 0.15) 100%);

  &__bg {
    position: absolute;
    inset: 0;
    background: 
      radial-gradient(circle at 20% 50%, rgba($neon-blue, 0.3) 0%, transparent 50%),
      radial-gradient(circle at 80% 50%, rgba($neon-pink, 0.3) 0%, transparent 50%),
      radial-gradient(circle at 50% 80%, rgba($neon-purple, 0.3) 0%, transparent 50%);
    animation: rgb-split 5s infinite;
  }

  &__scanlines {
    position: absolute;
    inset: 0;
    background: linear-gradient(
      to bottom,
      transparent 50%,
      rgba(0, 0, 0, 0.05) 50%
    );
    background-size: 100% 4px;
    z-index: 2;
    pointer-events: none;
  }

  &__inner {
    position: relative;
    z-index: 3;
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
    gap: 0.75rem;
  }

  &__badge {
    font-size: 0.65rem;
    font-weight: 700;
    color: $neon-green;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    padding: 0.3rem 0.8rem;
    background: rgba($neon-green, 0.1);
    border: 1px solid rgba($neon-green, 0.3);
    align-self: flex-start;

    @media (max-width: 900px) {
      align-self: center;
    }
  }

  &__title {
    font-family: $font-display;
    font-size: 2.8rem;
    font-weight: 900;
    color: $text-primary;
    letter-spacing: 0.02em;
    text-shadow: 
      0 0 20px rgba($neon-blue, 0.4),
      0 0 40px rgba($neon-purple, 0.2);
  }

  &__desc {
    font-size: 1rem;
    color: $text-muted;
    font-weight: 500;
  }

  &__count {
    display: flex;
    align-items: baseline;
    gap: 0.5rem;
    margin-top: 0.5rem;
  }

  &__count-num {
    font-family: $font-display;
    font-size: 1.8rem;
    font-weight: 900;
    color: $neon-pink;
    text-shadow: 0 0 20px rgba($neon-pink, 0.5);
  }

  &__count-label {
    font-size: 0.85rem;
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
    padding: 1rem 1.75rem;
    font-size: 0.9rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.3s;
    border: none;
    position: relative;
    overflow: hidden;

    &::before {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
      transform: translateX(-100%);
      transition: transform 0.5s;
    }

    &:hover {
      transform: translateY(-3px);

      &::before {
        transform: translateX(100%);
      }
    }

    &--primary {
      background: linear-gradient(135deg, $neon-blue 0%, $neon-purple 50%, $neon-pink 100%);
      color: #fff;
      box-shadow: 
        0 10px 30px rgba($neon-blue, 0.4),
        0 0 60px rgba($neon-purple, 0.2);

      &:hover {
        box-shadow: 
          0 15px 40px rgba($neon-blue, 0.5),
          0 0 80px rgba($neon-purple, 0.3);
      }
    }

    &--secondary {
      background: rgba($text-primary, 0.15);
      color: $text-primary;
      border: 2px solid rgba($text-primary, 0.4);

      &:hover {
        border-color: $neon-pink;
        color: $neon-pink;
        box-shadow: 0 0 30px rgba($neon-pink, 0.3);
      }
    }

    &--ghost {
      background: transparent;
      color: $text-muted;
      border: 2px solid rgba($text-primary, 0.2);

      &:hover {
        border-color: $text-primary;
        color: $text-primary;
        box-shadow: 0 0 20px rgba($text-primary, 0.1);
      }
    }
  }

  &__btn-icon {
    width: 18px;
    height: 18px;
  }
}
</style>
