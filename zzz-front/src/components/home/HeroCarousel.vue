<template>
  <div class="hero-carousel">
    <div
      v-for="(slide, i) in slides"
      :key="i"
      class="hero-carousel__slide"
      :class="{ active: current === i }"
    >
      <div class="hero-carousel__bg" :style="{ 
        background: slide.bgGradient,
        backgroundImage: slide.bgImage ? `url(${slide.bgImage}), ${slide.bgGradient}` : slide.bgGradient,
        backgroundSize: slide.bgImage ? 'cover' : 'auto',
        backgroundPosition: slide.bgImage ? 'center' : 'auto'
      }"></div>
      <div class="hero-carousel__bg-overlay"></div>
      
      <div class="hero-carousel__content">
        <div class="hero-carousel__character-info">
          <div class="hero-carousel__character-title">
            <span class="hero-carousel__character-family">{{ slide.character.family }}</span>
            <span class="hero-carousel__character-name">{{ slide.character.name }}</span>
          </div>
          <div class="hero-carousel__character-tag">
            <span class="hero-carousel__tag-new">NEW</span>
            <span class="hero-carousel__tag-type">{{ slide.character.type }}</span>
          </div>
          <p class="hero-carousel__character-desc">{{ slide.character.desc }}</p>
        </div>

        <div class="hero-carousel__version-info">
          <div class="hero-carousel__version-badge">
            <span class="hero-carousel__version-num">{{ slide.version.num }}</span>
            <span class="hero-carousel__version-label">{{ slide.version.label }}</span>
          </div>
          <h2 class="hero-carousel__version-title">{{ slide.version.title }}</h2>
          <p class="hero-carousel__version-subtitle">{{ slide.version.subtitle }}</p>
        </div>

        <div class="hero-carousel__actions">
          <a href="https://download.mihoyo.com/zzz/pc/latest" target="_blank" class="hero-carousel__btn hero-carousel__btn--primary">
            <svg viewBox="0 0 20 20" class="hero-carousel__btn-icon">
              <path d="M10 12a2 2 0 100-4 2 2 0 000 4zm-6 6a6 6 0 0112 0H4zM14 6a4 4 0 11-8 0 4 4 0 018 0z" fill="currentColor"/>
            </svg>
            立即下载
            <span class="hero-carousel__btn-count">{{ slide.downloadCount }}</span>
          </a>
          <button class="hero-carousel__btn hero-carousel__btn--secondary">
            <svg viewBox="0 0 20 20" class="hero-carousel__btn-icon">
              <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" fill="currentColor"/>
            </svg>
            查看 PV
          </button>
        </div>
      </div>

      <div class="hero-carousel__character-visual">
        <div class="hero-carousel__character-img">
          <div class="hero-carousel__character-glow"></div>
        </div>
        <div class="hero-carousel__character-name-display">{{ slide.character.nameEn }}</div>
      </div>

      <div class="hero-carousel__decoration">
        <div class="hero-carousel__deco-circle hero-carousel__deco-circle--1"></div>
        <div class="hero-carousel__deco-circle hero-carousel__deco-circle--2"></div>
        <div class="hero-carousel__deco-line"></div>
      </div>
    </div>

    <div class="hero-carousel__pagination">
      <button
        v-for="(_, i) in slides"
        :key="i"
        class="hero-carousel__dot"
        :class="{ active: current === i }"
        @click="current = i"
      >
        <span class="hero-carousel__dot-inner"></span>
      </button>
    </div>

    <button class="hero-carousel__nav hero-carousel__nav--prev" @click="prev" aria-label="上一张">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M15 19l-7-7 7-7" stroke-width="2" stroke-linecap="round"/>
      </svg>
    </button>
    <button class="hero-carousel__nav hero-carousel__nav--next" @click="next" aria-label="下一张">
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
    bgGradient: 'linear-gradient(180deg, rgba(10, 10, 30, 0.85) 0%, rgba(20, 10, 40, 0.9) 50%, rgba(10, 20, 40, 0.85) 100%)',
    bgImage: 'https://fastcdn.mihoyo.com/content-v2/nap/165199/9f736f603f12fd5b51950ea508cb0ad7_8278604586890872762.png',
    character: {
      family: '罗斯凯莉法·外务省重局',
      name: '维琳娜',
      nameEn: 'VELIN',
      type: '支援 / 以太',
      desc: '新艾利都外务省重局的首席联络员，以优雅的姿态穿梭于各方势力之间。'
    },
    version: {
      num: '3.0',
      label: '全新版本',
      title: '某个梦游者的自白',
      subtitle: '现已上线'
    },
    downloadCount: '200万+'
  },
  {
    bgGradient: 'linear-gradient(180deg, rgba(10, 20, 30, 0.85) 0%, rgba(10, 30, 50, 0.9) 50%, rgba(20, 10, 30, 0.85) 100%)',
    bgImage: 'https://fastcdn.mihoyo.com/content-v2/nap/165191/432169007ba36eb3c61eb106df01e07b_4486164732808180643.png',
    character: {
      family: '维多利亚家政',
      name: '维奥拉',
      nameEn: 'VIOLA',
      type: '强攻 / 火',
      desc: '维多利亚家政的首席执事，以华丽的战斗风格著称。'
    },
    version: {
      num: '3.1',
      label: '前瞻预告',
      title: '漫长的告别',
      subtitle: '前瞻特别节目即将开启'
    },
    downloadCount: '200万+'
  },
  {
    bgGradient: 'linear-gradient(180deg, rgba(30, 10, 20, 0.85) 0%, rgba(40, 10, 30, 0.9) 50%, rgba(30, 20, 10, 0.85) 100%)',
    bgImage: 'https://fastcdn.mihoyo.com/content-v2/nap/165174/f597e97041402ce90be830a08de927d4_6370811728131673146.png',
    character: {
      family: '狡兔屋',
      name: '安比',
      nameEn: 'ANBY',
      type: '强攻 / 电',
      desc: '狡兔屋的沉默剑士，以闪电般的速度斩碎敌人的防线。'
    },
    version: {
      num: '联动活动',
      label: '雅迪联名',
      title: '高能进击',
      subtitle: '联名活动正式开启'
    },
    downloadCount: '200万+'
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
  timer = setInterval(next, 6000);
});

onUnmounted(() => {
  clearInterval(timer);
});
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.hero-carousel {
  position: relative;
  width: 100%;
  height: 100vh;
  overflow: hidden;

  &__slide {
    position: absolute;
    inset: 0;
    opacity: 0;
    visibility: hidden;
    transition: all 0.8s cubic-bezier(0.23, 1, 0.32, 1);
    z-index: 1;

    &.active {
      opacity: 1;
      visibility: visible;
      z-index: 2;
    }
  }

  &__bg {
    position: absolute;
    inset: 0;
    z-index: 0;
  }

  &__bg-overlay {
    position: absolute;
    inset: 0;
    background: 
      linear-gradient(180deg, rgba($bg-primary, 0.7) 0%, transparent 30%),
      linear-gradient(90deg, rgba($bg-primary, 0.9) 0%, transparent 40%),
      linear-gradient(0deg, rgba($bg-primary, 0.95) 0%, transparent 50%);
    z-index: 1;
  }

  &__content {
    position: relative;
    z-index: 3;
    padding: 150px 4rem 4rem;
    max-width: 600px;
  }

  &__character-info {
    margin-bottom: 2rem;
  }

  &__character-title {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    margin-bottom: 0.75rem;
  }

  &__character-family {
    font-size: 0.75rem;
    font-weight: 500;
    color: $neon-blue;
    letter-spacing: 0.1em;
  }

  &__character-name {
    font-family: $font-display;
    font-size: 2.5rem;
    font-weight: 900;
    color: $text-primary;
    letter-spacing: 0.05em;
    text-shadow: 0 0 30px rgba($neon-blue, 0.5);
  }

  &__character-tag {
    display: flex;
    gap: 0.5rem;
    margin-bottom: 1rem;
  }

  &__tag-new {
    padding: 0.25rem 0.75rem;
    background: $neon-pink;
    color: #000;
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.05em;
  }

  &__tag-type {
    padding: 0.25rem 0.75rem;
    background: rgba($neon-blue, 0.2);
    color: $neon-blue;
    font-size: 0.7rem;
    font-weight: 600;
    letter-spacing: 0.05em;
    border: 1px solid rgba($neon-blue, 0.3);
  }

  &__character-desc {
    font-size: 0.9rem;
    color: $text-muted;
    line-height: 1.6;
    max-width: 400px;
  }

  &__version-info {
    margin-bottom: 2.5rem;
  }

  &__version-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 0.5rem;
  }

  &__version-num {
    font-family: $font-display;
    font-size: 1.2rem;
    font-weight: 900;
    color: $neon-purple;
    text-shadow: 0 0 15px rgba($neon-purple, 0.8);
  }

  &__version-label {
    font-size: 0.7rem;
    color: $neon-purple;
    letter-spacing: 0.1em;
  }

  &__version-title {
    font-family: $font-display;
    font-size: 2.2rem;
    font-weight: 900;
    color: $text-primary;
    letter-spacing: 0.02em;
    margin-bottom: 0.25rem;
  }

  &__version-subtitle {
    font-size: 0.9rem;
    color: $neon-blue;
    letter-spacing: 0.1em;
  }

  &__actions {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
  }

  &__btn {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.85rem 1.75rem;
    font-size: 0.9rem;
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
        transform: translateY(-3px);
        box-shadow: 0 0 40px rgba($neon-blue, 0.7), 0 0 80px rgba($neon-purple, 0.5);
      }
    }

    &--secondary {
      background: rgba($bg-primary, 0.8);
      color: $text-primary;
      border: 1px solid rgba($text-primary, 0.3);
      backdrop-filter: blur(10px);

      &:hover {
        border-color: $neon-blue;
        color: $neon-blue;
        box-shadow: 0 0 20px rgba($neon-blue, 0.3);
      }
    }
  }

  &__btn-icon {
    width: 16px;
    height: 16px;
  }

  &__btn-count {
    font-size: 0.75rem;
    opacity: 0.8;
  }

  &__character-visual {
    position: absolute;
    right: 0;
    bottom: 0;
    z-index: 2;
    width: 60%;
    height: 100%;
    display: flex;
    align-items: flex-end;
    justify-content: flex-end;
  }

  &__character-img {
    position: relative;
    width: 100%;
    height: 90%;
    background: linear-gradient(180deg, rgba($neon-blue, 0.1) 0%, rgba($neon-purple, 0.1) 100%);
    clip-path: polygon(20% 0, 100% 0, 100% 100%, 0 100%);
  }

  &__character-glow {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 40%;
    background: radial-gradient(ellipse at center bottom, rgba($neon-blue, 0.3) 0%, rgba($neon-purple, 0.2) 40%, transparent 70%);
    filter: blur(40px);
  }

  &__character-name-display {
    position: absolute;
    bottom: 10%;
    right: 5%;
    font-family: $font-display;
    font-size: clamp(3rem, 10vw, 6rem);
    font-weight: 900;
    color: rgba($text-primary, 0.08);
    letter-spacing: 0.1em;
    pointer-events: none;
  }

  &__decoration {
    position: absolute;
    inset: 0;
    z-index: 1;
    pointer-events: none;
  }

  &__deco-circle {
    position: absolute;
    border-radius: 50%;
    opacity: 0.1;

    &--1 {
      width: 600px;
      height: 600px;
      top: -200px;
      right: -100px;
      background: $neon-blue;
      filter: blur(80px);
    }

    &--2 {
      width: 400px;
      height: 400px;
      bottom: -100px;
      right: 10%;
      background: $neon-purple;
      filter: blur(60px);
    }
  }

  &__deco-line {
    position: absolute;
    top: 30%;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba($neon-blue, 0.3), transparent);
  }

  &__pagination {
    position: absolute;
    bottom: 2rem;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    gap: 1rem;
    z-index: 5;
  }

  &__dot {
    width: 12px;
    height: 12px;
    background: transparent;
    border: 2px solid rgba($text-primary, 0.3);
    border-radius: 50%;
    cursor: pointer;
    transition: all 0.3s;
    display: flex;
    align-items: center;
    justify-content: center;

    &:hover {
      border-color: $neon-blue;
    }

    &.active {
      border-color: $neon-blue;

      .hero-carousel__dot-inner {
        width: 6px;
        height: 6px;
        background: $neon-blue;
        border-radius: 50%;
        box-shadow: 0 0 10px rgba($neon-blue, 0.8);
      }
    }
  }

  &__dot-inner {
    width: 0;
    height: 0;
    transition: all 0.3s;
  }

  &__nav {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 50px;
    height: 50px;
    background: rgba($bg-primary, 0.5);
    border: 1px solid rgba($text-primary, 0.2);
    color: $text-primary;
    cursor: pointer;
    transition: all 0.3s;
    z-index: 5;
    display: flex;
    align-items: center;
    justify-content: center;

    &:hover {
      background: rgba($neon-blue, 0.2);
      border-color: $neon-blue;
      color: $neon-blue;
    }

    &--prev { left: 1rem; }
    &--next { right: 1rem; }
  }
}

@media (max-width: 900px) {
  .hero-carousel__content {
    padding: 120px 2rem 2rem;
  }

  .hero-carousel__character-visual {
    width: 80%;
  }

  .hero-carousel__character-name-display {
    font-size: clamp(2rem, 8vw, 4rem);
  }
}
</style>