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
        <div class="hero-carousel__news-info">
          <div class="hero-carousel__news-badge">
            <span class="hero-carousel__news-label">{{ slide.label }}</span>
          </div>
          <h2 class="hero-carousel__news-title">{{ slide.title }}</h2>
          <div class="hero-carousel__news-content">
            <p v-for="(para, j) in slide.content" :key="j" class="hero-carousel__news-p">{{ para }}</p>
          </div>
          <div class="hero-carousel__news-footer">
            <span class="hero-carousel__news-hashtag">#{{ slide.hashtag }}</span>
            <span class="hero-carousel__news-source">绝区零官方</span>
          </div>
        </div>

        <div class="hero-carousel__actions">
          <button class="hero-carousel__btn hero-carousel__btn--primary">
            <svg viewBox="0 0 20 20" class="hero-carousel__btn-icon">
              <path d="M9 5l7 7-7 7" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>
            </svg>
            了解更多
          </button>
        </div>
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
    bgGradient: 'linear-gradient(180deg, rgba(10, 10, 30, 0.9) 0%, rgba(20, 10, 40, 0.95) 50%, rgba(10, 20, 40, 0.9) 100%)',
    bgImage: 'https://fastcdn.mihoyo.com/content-v2/nap/165191/ba077dc576b7a7780a8ef4f820388c1f_977848079253024886.png',
    label: '版本前瞻',
    title: '《绝区零》3.1版本「漫长的告别」前瞻特别节目预告',
    content: [
      '亲爱的绳匠，《绝区零》3.1版本「漫长的告别」前瞻特别节目，将于7月17日19:30正式播出!',
      '「天之算枢」的风暴远未平息，故事即将揭开新的一页:「结使」的真相、初代虚狩蕾米埃尔的过去、与最熟悉的陌生人重逢……',
      '本次节目还有神秘嘉宾到场，将带来意想不到的惊喜内容--敬请期待!',
      '节目直播期间不仅会掉落兑换码福利，还将抽取数位幸运绳匠送出神秘礼品，欢迎届时锁定直播，千万别错过!'
    ],
    hashtag: '绝区零3.1版本'
  },
  {
    bgGradient: 'linear-gradient(180deg, rgba(10, 20, 30, 0.9) 0%, rgba(10, 30, 50, 0.95) 50%, rgba(20, 10, 30, 0.9) 100%)',
    bgImage: 'https://fastcdn.mihoyo.com/content-v2/nap/165199/9f736f603f12fd5b51950ea508cb0ad7_8278604586890872762.png',
    label: '联动活动',
    title: 'KFCI绝区零联动:「天使」降临美味OnAir!',
    content: [
      '妄想天使美味舞台首演，一起围观小天使闪闪发光的瞬间吧~',
      '「『羽』你幻想，万『千』可『爱』!请支持妄想天使喵!」',
      '-欢迎来到新艾利都!'
    ],
    hashtag: 'KFCI联动'
  },
  {
    bgGradient: 'linear-gradient(180deg, rgba(30, 10, 20, 0.9) 0%, rgba(40, 10, 30, 0.95) 50%, rgba(30, 20, 10, 0.9) 100%)',
    bgImage: 'https://fastcdn.mihoyo.com/content-v2/nap/165174/f597e97041402ce90be830a08de927d4_6370811728131673146.png',
    label: '联名活动',
    title: '雅迪x绝区零联名正式开启!高能进击，骑遇新艾利都!',
    content: [
      '雅迪x绝区零「骑行委托计划」正式上线。',
      '感谢您的指名--',
      '维多利亚家政已为您规划好出行路线，愿您一路顺利。',
      '-欢迎来到新艾利都!'
    ],
    hashtag: '雅迪联名'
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

  &__news-info {
    margin-bottom: 2rem;
  }

  &__news-badge {
    margin-bottom: 0.75rem;
  }

  &__news-label {
    padding: 0.25rem 0.85rem;
    background: linear-gradient(135deg, $neon-blue 0%, $neon-purple 100%);
    color: #000;
    font-size: 0.65rem;
    font-weight: 700;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    box-shadow: 0 0 15px rgba($neon-blue, 0.4);
  }

  &__news-title {
    font-family: $font-display;
    font-size: clamp(1.5rem, 4vw, 2.2rem);
    font-weight: 900;
    color: $text-primary;
    letter-spacing: 0.02em;
    line-height: 1.3;
    margin-bottom: 1rem;
    text-shadow: 
      0 0 20px rgba($neon-blue, 0.3),
      0 0 40px rgba($neon-purple, 0.2);
  }

  &__news-content {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    margin-bottom: 1.25rem;
  }

  &__news-p {
    font-size: 0.9rem;
    color: $text-muted;
    line-height: 1.7;
    max-width: 500px;
    font-weight: 400;
  }

  &__news-footer {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 1.5rem;
  }

  &__news-hashtag {
    font-size: 0.75rem;
    color: $neon-pink;
    font-weight: 600;
    letter-spacing: 0.05em;
  }

  &__news-source {
    font-size: 0.7rem;
    color: rgba($text-muted, 0.6);
    font-style: italic;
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