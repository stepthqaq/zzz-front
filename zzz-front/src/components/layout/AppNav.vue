<template>
  <header class="nav" :class="{ 'nav--scrolled': isScrolled }">
    <div class="nav__inner">
      <router-link to="/" class="nav__logo">
        <div class="nav__logo-icon">
          <svg viewBox="0 0 48 48" fill="none">
            <rect x="4" y="4" width="18" height="18" fill="#00d0ff"/>
            <rect x="26" y="4" width="18" height="18" fill="#b040ff"/>
            <rect x="4" y="26" width="18" height="18" fill="#ff3e80"/>
            <rect x="26" y="26" width="18" height="18" fill="#00ff88"/>
            <rect x="10" y="10" width="6" height="6" fill="#0a0a0f"/>
            <rect x="32" y="10" width="6" height="6" fill="#0a0a0f"/>
            <rect x="10" y="32" width="6" height="6" fill="#0a0a0f"/>
            <rect x="32" y="32" width="6" height="6" fill="#0a0a0f"/>
          </svg>
        </div>
        <span class="nav__logo-text">ZZZ</span>
      </router-link>

      <nav class="nav__menu">
        <router-link
          v-for="item in menuItems"
          :key="item.path"
          :to="item.path"
          class="nav__link"
          :class="{ active: isActive(item) }"
        >
          <span class="nav__link-text">{{ item.label }}</span>
          <span v-if="item.badge" class="nav__link-badge">{{ item.badge }}</span>
        </router-link>
      </nav>

      <div class="nav__actions">
        <button class="nav__btn nav__btn--ghost" @click="$emit('login')">
          <svg viewBox="0 0 20 20" class="nav__btn-icon">
            <path d="M10 12a2 2 0 100-4 2 2 0 000 4zm0 6a6 6 0 006-6H4a6 6 0 006 6z" fill="currentColor"/>
          </svg>
          登录
        </button>
        <a href="https://download.mihoyo.com/zzz/pc/latest" target="_blank" class="nav__btn nav__btn--primary">
          <svg viewBox="0 0 20 20" class="nav__btn-icon">
            <path d="M3 10h10v2H3v-2zm14-4v8h2V6h-2zm-7 4h4v2h-4v-2zm-7 0h4v2H3v-2z" fill="currentColor"/>
          </svg>
          立即下载
        </a>
      </div>

      <button class="nav__burger" @click="menuOpen = !menuOpen" aria-label="菜单">
        <span class="nav__burger-line"></span>
        <span class="nav__burger-line"></span>
        <span class="nav__burger-line"></span>
      </button>
    </div>

    <div class="nav__mobile" :class="{ open: menuOpen }">
      <router-link
        v-for="item in menuItems"
        :key="item.path"
        :to="item.path"
        @click="menuOpen = false"
        class="nav__mobile-link"
      >
        {{ item.label }}
      </router-link>
      <div class="nav__mobile-actions">
        <button class="nav__btn nav__btn--ghost" @click="$emit('login'); menuOpen = false">登录</button>
        <a href="https://download.mihoyo.com/zzz/pc/latest" target="_blank" class="nav__btn nav__btn--primary">立即下载</a>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue';
import { useRoute } from 'vue-router';
import { useNavScroll } from '@/composables/useNavScroll';

defineEmits(['login']);

const route = useRoute();
const { isScrolled } = useNavScroll(60);
const menuOpen = ref(false);

const menuItems = [
  { label: '首页', path: '/' },
  { label: '角色', path: '/characters' },
  { label: '阵营', path: '/characters' },
  { label: '音擎', path: '/weapons' },
  { label: '资讯', path: '/news' },
];

const isActive = (item) => {
  if (item.path === '/') return route.path === '/';
  return route.path.startsWith(item.path);
};
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.nav {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: $z-sticky;
  height: $nav-height;
  transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1);
  background: transparent;
  backdrop-filter: blur(0);

  &--scrolled {
    height: $nav-height-shrink;
    background: rgba($bg-primary, 0.92);
    backdrop-filter: blur(20px);
    border-bottom: 1px solid rgba($neon-blue, 0.15);
    box-shadow: 0 4px 32px rgba(0, 0, 0, 0.6);
  }

  &__inner {
    max-width: 1600px;
    margin: 0 auto;
    padding: 0 2rem;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__logo {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    transition: transform 0.3s;

    &:hover {
      transform: scale(1.05);
    }
  }

  &__logo-icon {
    width: 36px;
    height: 36px;
    filter: drop-shadow(0 0 8px rgba($neon-blue, 0.6));
  }

  &__logo-text {
    font-family: $font-display;
    font-size: 1.3rem;
    font-weight: 900;
    letter-spacing: 0.1em;
    color: $text-primary;
    text-shadow: 0 0 10px rgba($neon-blue, 0.5);
  }

  &__menu {
    display: flex;
    gap: 2.5rem;
  }

  &__link {
    position: relative;
    display: flex;
    align-items: center;
    gap: 0.3rem;
    font-family: $font-display;
    font-size: 0.85rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    color: $text-muted;
    transition: all 0.3s;

    &::before {
      content: '';
      position: absolute;
      bottom: -4px;
      left: 0;
      width: 0;
      height: 2px;
      background: $neon-blue;
      box-shadow: 0 0 10px rgba($neon-blue, 0.8);
      transition: width 0.3s;
    }

    &:hover, &.active {
      color: $text-primary;

      &::before {
        width: 100%;
      }
    }
  }

  &__link-badge {
    font-size: 0.65rem;
    padding: 0.15rem 0.4rem;
    background: $neon-pink;
    color: #000;
    font-weight: 700;
    border-radius: 2px;
    animation: pulse-badge 2s infinite;
  }

  &__actions {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  &__btn {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.5rem 1.25rem;
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 0.05em;
    cursor: pointer;
    transition: all 0.3s;
    border: none;
    text-decoration: none;

    &--ghost {
      background: transparent;
      border: 1px solid rgba($text-primary, 0.3);
      color: $text-primary;

      &:hover {
        border-color: $neon-blue;
        color: $neon-blue;
        box-shadow: 0 0 15px rgba($neon-blue, 0.3);
      }
    }

    &--primary {
      background: linear-gradient(135deg, $neon-blue 0%, $neon-purple 100%);
      color: #000;
      box-shadow: $shadow-neon-blue;

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 0 30px rgba($neon-blue, 0.6), 0 0 60px rgba($neon-purple, 0.4);
      }
    }
  }

  &__btn-icon {
    width: 14px;
    height: 14px;
  }

  &__burger {
    display: none;
    flex-direction: column;
    gap: 4px;
    background: none;
    border: none;
    cursor: pointer;
    padding: 6px;
  }

  &__burger-line {
    display: block;
    width: 24px;
    height: 2px;
    background: $text-primary;
    transition: all 0.3s;

    &:nth-child(1) { transform-origin: left; }
    &:nth-child(3) { transform-origin: left; }
  }

  &__mobile {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: rgba($bg-primary, 0.98);
    backdrop-filter: blur(20px);
    padding: 1rem 2rem;
    border-top: 1px solid rgba($neon-blue, 0.1);
    flex-direction: column;
    gap: 0.5rem;
    opacity: 0;
    visibility: hidden;
    transform: translateY(-10px);
    transition: all 0.3s;

    &.open {
      display: flex;
      opacity: 1;
      visibility: visible;
      transform: translateY(0);
    }
  }

  &__mobile-link {
    padding: 0.75rem 0;
    font-family: $font-display;
    font-size: 0.95rem;
    font-weight: 600;
    letter-spacing: 0.05em;
    color: $text-muted;
    transition: color 0.3s;

    &:hover {
      color: $neon-blue;
    }
  }

  &__mobile-actions {
    display: flex;
    gap: 0.75rem;
    margin-top: 1rem;
    padding-top: 1rem;
    border-top: 1px solid rgba($text-primary, 0.1);
  }
}

@keyframes pulse-badge {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

@media (max-width: 900px) {
  .nav__menu { display: none; }
  .nav__actions { display: none; }
  .nav__burger { display: flex; }
}
</style>