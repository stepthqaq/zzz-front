<template>
  <div class="news-page">
    <AppNav />
    <div class="section">
      <h1 class="section-title">资讯公告</h1>
      <div class="news-page__list">
        <router-link v-for="item in list" :key="item.id" :to="`/news/${item.slug}`" class="news-item">
          <div class="news-item__thumb"><span>{{ item.title?.[0] }}</span></div>
          <div class="news-item__body">
            <span v-if="item.is_headline" class="news-item__tag">头条</span>
            <h3>{{ item.title }}</h3>
            <p>{{ item.summary }}</p>
            <time>{{ formatDate(item.published_at) }}</time>
          </div>
        </router-link>
      </div>
    </div>
    <AppFooter />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import AppNav from '@/components/layout/AppNav.vue';
import AppFooter from '@/components/layout/AppFooter.vue';
import { getNewsList } from '@/api/news';

const list = ref([]);
const formatDate = (d) => d ? new Date(d).toLocaleDateString('zh-CN') : '';

onMounted(async () => {
  try {
    const res = await getNewsList({ limit: 20 });
    list.value = res.data?.list || [];
  } catch { /* ignore */ }
});
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;
@use '@/assets/styles/mixins' as *;

.news-page {
  background: $bg-primary;
  min-height: 100vh;
  padding-top: $nav-height;

  &__list { display: flex; flex-direction: column; gap: 1rem; }
}

.news-item {
  @include film-border;
  display: flex;
  gap: 1.5rem;
  padding: 1.5rem;
  transition: all 0.3s;
  &:hover { border-color: $neon-blue; transform: skewX(-1deg); }

  &__thumb {
    width: 100px; height: 72px; flex-shrink: 0;
    background: linear-gradient(135deg, rgba($neon-blue, 0.3), rgba($neon-purple, 0.2));
    display: flex; align-items: center; justify-content: center;
    border: 2px solid rgba(255,255,255,0.3);
    span { font-family: $font-display; font-size: 2rem; color: rgba(255,255,255,0.3); }
  }

  &__tag {
    display: inline-block;
    padding: 0.1rem 0.5rem;
    background: $neon-pink;
    color: #000;
    font-size: 0.7rem;
    font-weight: 700;
    transform: skewX(-4deg);
    margin-bottom: 0.25rem;
  }

  h3 { font-size: 1.1rem; margin-bottom: 0.25rem; transform: skewX(-2deg); }
  p { color: $text-muted; font-size: 0.85rem; margin-bottom: 0.25rem; }
  time { font-size: 0.75rem; color: rgba(255,255,255,0.4); }
}
</style>
