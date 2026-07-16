<template>
  <div class="news-carousel">
    <div
      v-for="(slide, i) in slides"
      :key="i"
      class="news-carousel__slide"
      :class="{ active: current === i }"
    >
      <div class="news-carousel__bg" :style="{ backgroundImage: `url(${slide.image})` }"></div>
      <div class="news-carousel__overlay"></div>
      <div class="news-carousel__content">
        <span class="news-carousel__label">{{ slide.label }}</span>
        <h2 class="news-carousel__title">{{ slide.title }}</h2>
        <p class="news-carousel__summary">{{ slide.summary }}</p>
      </div>
    </div>

    <div class="news-carousel__pagination">
      <button
        v-for="(_, i) in slides"
        :key="i"
        class="news-carousel__dot"
        :class="{ active: current === i }"
        @click="current = i"
      ></button>
    </div>

    <button class="news-carousel__nav news-carousel__nav--prev" @click="prev">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M15 19l-7-7 7-7" stroke-width="2" stroke-linecap="round"/>
      </svg>
    </button>
    <button class="news-carousel__nav news-carousel__nav--next" @click="next">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M9 5l7 7-7 7" stroke-width="2" stroke-linecap="round"/>
      </svg>
    </button>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const slides = [
  {
    image: 'https://fastcdn.mihoyo.com/content-v2/nap/165191/ba077dc576b7a7780a8ef4f820388c1f_977848079253024886.png',
    label: '版本前瞻',
    title: '《绝区零》3.1版本「漫长的告别」前瞻特别节目预告',
    summary: '亲爱的绳匠，《绝区零》3.1版本前瞻特别节目，将于7月17日19:30正式播出!'
  },
  {
    image: 'https://fastcdn.mihoyo.com/content-v2/nap/165199/9f736f603f12fd5b51950ea508cb0ad7_8278604586890872762.png',
    label: '联动活动',
    title: 'KFC × 绝区零联动：「天使」降临 美味OnAir!',
    summary: 'KFC联动活动正式开启，限定奖励等你获取'
  },
  {
    image: 'https://fastcdn.mihoyo.com/content-v2/nap/165174/f597e97041402ce90be830a08de927d4_6370811728131673146.png',
    label: '联名活动',
    title: '雅迪 × 绝区零联名正式开启!',
    summary: '高能进击，骑遇新艾利都!'
  },
  {
    image: 'https://fastcdn.mihoyo.com/content-v2/nap/164712/faf7272cb9a015565514860fc6f66634_1794194165356325946.png',
    label: '版本更新',
    title: '《绝区零》3.0版本「某个梦游者的自白」',
    summary: '全新版本正式上线，天空岛篇章开启'
  },
  {
    image: 'https://fastcdn.mihoyo.com/content-v2/nap/164825/4c61aabdf5b98b37a1aef92dfeb32d9f_2746153385896587274.jpeg',
    label: '限时活动',
    title: '空洞探索活动',
    summary: '深入空洞，探索未知，丰厚奖励等你来拿'
  },
  {
    image: 'https://fastcdn.mihoyo.com/content-v2/nap/165143/3552abba0aa4e60ce4d293f0cddae07c_4390662585012692006.png',
    label: '新角色',
    title: '全新代理人即将登场',
    summary: '新艾利都迎来新的伙伴!'
  },
  {
    image: 'https://fastcdn.mihoyo.com/content-v2/nap/165136/0889de622eea73fb4aa0cfbd5774c496_2235252743618603226.png',
    label: '版本活动',
    title: '限时挑战活动开启',
    summary: '展示你的实力，赢取限定奖励'
  },
  {
    image: 'https://fastcdn.mihoyo.com/content-v2/nap/164750/0fd9169304b6dbe915c784b58f5db55a_7863443653409836925.jpeg',
    label: '福利活动',
    title: '登录福利活动进行中',
    summary: '每日登录即可领取丰厚奖励'
  }
];

const current = ref(0);
let timer = null;

const next = () => {
  current.value = (current.value + 1) % slides.length;
};

const prev = () => {
  current.value = (current.value - 1 + slides.length) % slides.length;
};

onMounted(() => {
  timer = setInterval(next, 5000);
});

onUnmounted(() => {
  clearInterval(timer);
});
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.news-carousel {
  position: relative;
  width: 100%;
  height: 400px;
  overflow: hidden;
  margin-bottom: 2rem;

  @media (max-width: 768px) {
    height: 300px;
  }
}

.news-carousel__slide {
  position: absolute;
  inset: 0;
  opacity: 0;
  visibility: hidden;
  transition: all 0.6s ease;

  &.active {
    opacity: 1;
    visibility: visible;
  }
}

.news-carousel__bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  filter: brightness(0.7);
}

.news-carousel__overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    rgba($bg-primary, 0.95) 0%,
    rgba($bg-primary, 0.7) 40%,
    rgba($bg-primary, 0.3) 100%
  );
}

.news-carousel__content {
  position: absolute;
  left: 2rem;
  top: 50%;
  transform: translateY(-50%);
  max-width: 500px;
  z-index: 2;
}

.news-carousel__label {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  background: linear-gradient(135deg, $neon-blue 0%, $neon-purple 100%);
  color: #000;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  margin-bottom: 0.75rem;
}

.news-carousel__title {
  font-family: $font-display;
  font-size: clamp(1.5rem, 4vw, 2.5rem);
  font-weight: 900;
  color: $text-primary;
  line-height: 1.2;
  margin-bottom: 0.5rem;
  text-shadow: 0 0 20px rgba($neon-blue, 0.3);
}

.news-carousel__summary {
  color: $text-muted;
  font-size: 0.95rem;
  line-height: 1.5;
}

.news-carousel__pagination {
  position: absolute;
  bottom: 1.5rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 0.5rem;
  z-index: 3;
}

.news-carousel__dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: rgba($text-primary, 0.3);
  border: none;
  cursor: pointer;
  transition: all 0.3s;

  &.active {
    background: $neon-blue;
    box-shadow: 0 0 10px rgba($neon-blue, 0.8);
  }

  &:hover {
    background: rgba($text-primary, 0.6);
  }
}

.news-carousel__nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 40px;
  height: 40px;
  background: rgba($bg-primary, 0.6);
  border: 1px solid rgba($text-primary, 0.2);
  color: $text-primary;
  cursor: pointer;
  transition: all 0.3s;
  z-index: 3;
  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    width: 20px;
    height: 20px;
  }

  &:hover {
    background: rgba($neon-blue, 0.2);
    border-color: $neon-blue;
    color: $neon-blue;
  }

  &--prev { left: 1rem; }
  &--next { right: 1rem; }
}
</style>