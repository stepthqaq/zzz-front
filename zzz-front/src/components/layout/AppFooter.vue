<template>
  <footer class="footer">
    <div class="footer__inner">
      <div class="footer__brand">
        <span class="footer__logo">绝区零</span>
        <p class="footer__copy">© 2026 同人官网 · 非官方项目</p>
      </div>

      <nav class="footer__links">
        <a href="#">客服中心</a>
        <a href="#">隐私政策</a>
        <a href="#">用户协议</a>
        <router-link to="/admin/login">管理后台</router-link>
      </nav>

      <div class="footer__download">
        <a href="https://download.mihoyo.com/zzz/pc/latest" target="_blank" class="footer__dl-btn">PC 下载</a>
        <a href="https://download.mihoyo.com/zzz/android/latest" target="_blank" class="footer__dl-btn">手机下载</a>
        <a href="https://cloud.mihoyo.com/zzz" target="_blank" class="footer__dl-btn footer__dl-btn--neon">云游戏</a>
      </div>
    </div>

    <div class="footer__bottom">
      <span>本网站为同人创作，与 miHoYo 无关</span>
      <span class="footer__age">12+</span>
    </div>
  </footer>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;
@use '@/assets/styles/mixins' as *;

.footer {
  background: rgba(8, 8, 12, 0.95);
  border-top: 1px solid rgba($neon-blue, 0.15);
  padding: 3rem 2rem 1.5rem;

  &__inner {
    max-width: 1400px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 2rem;
    align-items: start;

    @media (max-width: 768px) { grid-template-columns: 1fr; }
  }

  &__logo {
    font-family: $font-display;
    font-size: 1.5rem;
    font-style: italic;
    color: $neon-blue;
    transform: skewX(-6deg);
    display: block;
    margin-bottom: 0.5rem;
  }

  &__copy { color: $text-muted; font-size: 0.8rem; }

  &__links {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    a {
      color: $text-muted;
      font-size: 0.85rem;
      transition: color 0.3s;
      &:hover { color: $neon-blue; }
    }
  }

  &__download { display: flex; flex-direction: column; gap: 0.5rem; }

  &__dl-btn {
    display: inline-block;
    padding: 0.5rem 1rem;
    border: 1px solid rgba(255,255,255,0.3);
    font-size: 0.8rem;
    transform: skewX(-4deg);
    transition: all 0.3s;
    &:hover { border-color: $neon-blue; color: $neon-blue; }
    &--neon {
      background: $neon-blue;
      color: #000;
      border-color: $neon-blue;
      font-weight: 700;
    }
  }

  &__bottom {
    max-width: 1400px;
    margin: 2rem auto 0;
    padding-top: 1.5rem;
    border-top: 1px solid rgba(255,255,255,0.08);
    display: flex;
    justify-content: space-between;
    align-items: center;
    color: rgba(255,255,255,0.35);
    font-size: 0.75rem;
  }

  &__age {
    border: 1px solid rgba(255,255,255,0.3);
    padding: 0.2rem 0.5rem;
    font-weight: 700;
  }
}
</style>
