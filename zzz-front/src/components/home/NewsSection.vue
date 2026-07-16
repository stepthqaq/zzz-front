<template>
  <section class="news-section section">
    <h2 class="section-title">资讯</h2>
    <div class="news-section__grid">
      <!-- 头条大图 -->
      <router-link
        v-if="headline"
        :to="`/news/${headline.slug}`"
        class="news-section__headline"
      >
        <div class="news-section__headline-bg" :style="{ backgroundImage: headline.image ? `url(${headline.image})` : '' }">
          <div class="news-section__headline-overlay"></div>
          <div class="news-section__headline-content">
            <span class="news-section__headline-tag">头条</span>
            <h3>{{ headline.title }}</h3>
            <p>{{ headline.summary }}</p>
          </div>
        </div>
      </router-link>

      <!-- 右侧小卡片 -->
      <div class="news-section__list">
        <router-link
          v-for="item in newsList"
          :key="item.id"
          :to="`/news/${item.slug}`"
          class="news-section__item"
        >
          <div class="news-section__thumb" :style="{ backgroundImage: item.image ? `url(${item.image})` : '' }">
            <span v-if="!item.image">{{ item.title?.[0] }}</span>
          </div>
          <div class="news-section__meta">
            <h4>{{ item.title }}</h4>
            <time>{{ formatDate(item.published_at) }}</time>
          </div>
        </router-link>
      </div>
    </div>
    <router-link to="/news" class="section-cta">查看全部资讯 →</router-link>
  </section>
</template>

<script setup>
defineProps({
  headline: { type: Object, default: null },
  newsList: { type: Array, default: () => [] },
});

const formatDate = (d) => {
  if (!d) return '';
  return new Date(d).toLocaleDateString('zh-CN');
};
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;
@use '@/assets/styles/mixins' as *;

.news-section {
  &__grid {
    display: grid;
    grid-template-columns: 1.2fr 1fr;
    gap: 1.5rem;

    @media (max-width: 768px) { grid-template-columns: 1fr; }
  }

  &__headline {
    @include film-border;
    @include scanlines;
    display: block;
    min-height: 320px;
    overflow: hidden;
    transition: all 0.3s;
    &:hover { @include neon-glow($neon-pink, 12px); }
  }

  &__headline-bg {
    height: 100%;
    padding: 2rem;
    background: linear-gradient(135deg, rgba($neon-purple, 0.2), rgba($neon-blue, 0.1));
    background-size: cover;
    background-position: center;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    min-height: 320px;
    position: relative;
  }

  &__headline-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, rgba($bg-primary, 0.95) 0%, rgba($bg-primary, 0.6) 50%, transparent 100%);
  }

  &__headline-content {
    position: relative;
    z-index: 1;
  }

  &__headline-tag {
    display: inline-block;
    padding: 0.2rem 0.75rem;
    background: $neon-pink;
    color: #000;
    font-size: 0.75rem;
    font-weight: 700;
    transform: skewX(-6deg);
    align-self: flex-start;
    margin-bottom: 1rem;
  }

  &__headline h3 {
    font-family: $font-display;
    font-size: 1.5rem;
    font-style: italic;
    transform: skewX(-3deg);
    margin-bottom: 0.5rem;
  }

  &__headline p { color: $text-muted; font-size: 0.9rem; }

  &__list { display: flex; flex-direction: column; gap: 1rem; }

  &__item {
    @include film-border;
    display: flex;
    gap: 1rem;
    padding: 1rem;
    transition: all 0.3s;
    &:hover { border-color: $neon-blue; transform: skewX(-1deg); }
  }

  &__thumb {
    width: 80px;
    height: 60px;
    flex-shrink: 0;
    background: linear-gradient(135deg, rgba($neon-blue, 0.3), rgba($neon-purple, 0.2));
    background-size: cover;
    background-position: center;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 2px solid rgba(255,255,255,0.3);
    span {
      font-family: $font-display;
      font-size: 1.5rem;
      color: rgba(255,255,255,0.4);
    }
  }

  &__meta {
    h4 {
      font-size: 0.95rem;
      margin-bottom: 0.25rem;
      transform: skewX(-2deg);
    }
    time { font-size: 0.75rem; color: $text-muted; }
  }
}
</style>
