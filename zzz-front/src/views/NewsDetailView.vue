<template>
  <div class="news-detail">
    <AppNav />
    <article class="section" v-if="article">
      <h1 class="section-title">{{ article.title }}</h1>
      <time class="news-detail__date">{{ formatDate(article.published_at) }}</time>
      <div class="news-detail__content" v-html="article.content"></div>
    </article>
    <AppFooter />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import AppNav from '@/components/layout/AppNav.vue';
import AppFooter from '@/components/layout/AppFooter.vue';
import { getNewsDetail } from '@/api/news';

const route = useRoute();
const article = ref(null);
const formatDate = (d) => d ? new Date(d).toLocaleDateString('zh-CN') : '';

onMounted(async () => {
  try {
    const res = await getNewsDetail(route.params.slug);
    article.value = res.data;
  } catch { /* ignore */ }
});
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;
@use '@/assets/styles/mixins' as *;

.news-detail {
  background: $bg-primary;
  min-height: 100vh;
  padding-top: $nav-height;

  &__date { color: $text-muted; font-size: 0.85rem; display: block; margin-bottom: 2rem; }

  &__content {
    @include film-border;
    padding: 2rem;
    color: $text-muted;
    line-height: 1.9;
    :deep(p) { margin-bottom: 1rem; }
  }
}
</style>
