<template>
  <div class="version-banner">
    <div class="version-banner__bg"></div>
    <div class="version-banner__bg-overlay"></div>
    
    <div class="version-banner__inner">
      <div class="version-banner__left">
        <div class="version-banner__year">2026</div>
        <div class="version-banner__welcome">WELCOME TO NEW ELYSIUM</div>
        <div class="version-banner__subtitle">新艾利都欢迎您的到来</div>
      </div>

      <div class="version-banner__center">
        <div class="version-banner__title">
          <span class="version-banner__title-text">某个梦游者的自白</span>
          <span class="version-banner__title-decoration"></span>
        </div>
        <div class="version-banner__version">
          <span class="version-banner__version-num">3.0</span>
          <span class="version-banner__version-label">全新版本</span>
        </div>
      </div>

      <div class="version-banner__right">
        <div class="version-banner__info">
          <span class="version-banner__info-label">全新角色</span>
          <span class="version-banner__info-value">维琳娜</span>
        </div>
        <div class="version-banner__info">
          <span class="version-banner__info-label">活动时间</span>
          <span class="version-banner__info-value">6月17日起</span>
        </div>
      </div>

      <a href="https://download.mihoyo.com/zzz/pc/latest" target="_blank" class="version-banner__btn">
        <svg viewBox="0 0 20 20" class="version-banner__btn-icon">
          <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" fill="currentColor"/>
        </svg>
        <span class="version-banner__btn-text">立即下载</span>
        <span class="version-banner__btn-count">200万+</span>
      </a>
    </div>
  </div>
</template>

<script setup>
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.version-banner {
  position: relative;
  padding: 2rem 0;
  overflow: hidden;

  &__bg {
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, $neon-blue 0%, $neon-purple 50%, $neon-pink 100%);
  }

  &__bg-overlay {
    position: absolute;
    inset: 0;
    background: rgba($bg-primary, 0.85);
    backdrop-filter: blur(4px);
  }

  &__inner {
    position: relative;
    z-index: 1;
    max-width: 1400px;
    margin: 0 auto;
    padding: 0 2rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2rem;
  }

  &__left {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  &__year {
    font-family: $font-display;
    font-size: 1.5rem;
    font-weight: 900;
    color: $neon-blue;
    letter-spacing: 0.1em;
  }

  &__welcome {
    font-size: 0.7rem;
    font-weight: 600;
    color: $text-muted;
    letter-spacing: 0.15em;
  }

  &__subtitle {
    font-size: 0.8rem;
    color: $text-secondary;
  }

  &__center {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
  }

  &__title {
    position: relative;
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  &__title-text {
    font-family: $font-display;
    font-size: 1.8rem;
    font-weight: 900;
    color: $text-primary;
    letter-spacing: 0.05em;
    text-shadow: 0 0 20px rgba($neon-blue, 0.5);
  }

  &__title-decoration {
    width: 60px;
    height: 2px;
    background: linear-gradient(90deg, $neon-blue, $neon-purple);
    box-shadow: 0 0 10px rgba($neon-blue, 0.8);
  }

  &__version {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  &__version-num {
    font-family: $font-display;
    font-size: 1.2rem;
    font-weight: 900;
    color: $neon-purple;
    text-shadow: 0 0 10px rgba($neon-purple, 0.8);
  }

  &__version-label {
    font-size: 0.7rem;
    color: $neon-purple;
    letter-spacing: 0.1em;
  }

  &__right {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  &__info {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  &__info-label {
    font-size: 0.7rem;
    color: $text-muted;
    letter-spacing: 0.05em;
  }

  &__info-value {
    font-size: 0.85rem;
    font-weight: 600;
    color: $text-primary;
  }

  &__btn {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem 1.5rem;
    background: linear-gradient(135deg, $neon-blue 0%, $neon-purple 100%);
    color: #000;
    font-size: 0.85rem;
    font-weight: 700;
    letter-spacing: 0.05em;
    border: none;
    cursor: pointer;
    transition: all 0.3s;
    box-shadow: $shadow-neon-blue;

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 0 30px rgba($neon-blue, 0.6), 0 0 60px rgba($neon-purple, 0.4);
    }
  }

  &__btn-icon {
    width: 16px;
    height: 16px;
  }

  &__btn-text {
    font-weight: 700;
  }

  &__btn-count {
    font-size: 0.7rem;
    opacity: 0.8;
  }
}

@media (max-width: 900px) {
  .version-banner__inner {
    flex-wrap: wrap;
    text-align: center;
  }

  .version-banner__left {
    order: 2;
  }

  .version-banner__center {
    order: 1;
    width: 100%;
  }

  .version-banner__right {
    order: 3;
  }

  .version-banner__btn {
    order: 4;
    margin: 0 auto;
  }

  .version-banner__title-text {
    font-size: 1.4rem;
  }
}
</style>