<template>
  <div class="news-page">
    <AppNav />
    <div class="section">
      <h1 class="section-title">资讯公告</h1>
      <div class="news-page__grid">
        <router-link
          v-for="item in newsWithImages"
          :key="item.id"
          :to="`/news/${item.slug}`"
          class="news-page__card"
        >
          <div class="news-page__card-image" :style="{ backgroundImage: `url(${item.image})` }"></div>
          <div class="news-page__card-content">
            <span v-if="item.is_headline" class="news-page__card-tag">头条</span>
            <span class="news-page__card-label">{{ item.label }}</span>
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

const newsList = ref([]);

const newsImages = [
  'https://fastcdn.mihoyo.com/content-v2/nap/165139/d23664561b9cb1c86918cdcdc35b18d3_2811863415342396044.png',
  'https://fastcdn.mihoyo.com/content-v2/nap/165199/9f736f603f12fd5b51950ea508cb0ad7_8278604586890872762.png',
  'https://fastcdn.mihoyo.com/content-v2/nap/165191/ba077dc576b7a7780a8ef4f820388c1f_977848079253024886.png',
  'https://fastcdn.mihoyo.com/content-v2/nap/165174/f597e97041402ce90be830a08de927d4_6370811728131673146.png',
  'https://fastcdn.mihoyo.com/content-v2/nap/164712/faf7272cb9a015565514860fc6f66634_1794194165356325946.png',
  'https://fastcdn.mihoyo.com/content-v2/nap/164825/4c61aabdf5b98b37a1aef92dfeb32d9f_2746153385896587274.jpeg',
  'https://fastcdn.mihoyo.com/content-v2/nap/165143/3552abba0aa4e60ce4d293f0cddae07c_4390662585012692006.png',
  'https://fastcdn.mihoyo.com/content-v2/nap/165136/0889de622eea73fb4aa0cfbd5774c496_2235252743618603226.png',
  'https://fastcdn.mihoyo.com/content-v2/nap/164750/0fd9169304b6dbe915c784b58f5db55a_7863443653409836925.jpeg'
];

const labels = ['版本活动', '联动活动', '版本前瞻', '联名活动', '版本更新', '限时活动', '新角色', '版本活动', '福利活动'];

const newsWithImages = ref([]);

const formatDate = (d) => d ? new Date(d).toLocaleDateString('zh-CN') : '';

onMounted(async () => {
  try {
    const res = await getNewsList({ limit: 20 });
    newsList.value = res.data?.list || [];
    newsWithImages.value = newsList.value.map((item, index) => ({
      ...item,
      image: newsImages[index % newsImages.length],
      label: labels[index % labels.length]
    }));
  } catch {
    newsWithImages.value = newsImages.map((image, index) => ({
      id: index + 1,
      slug: `news-${index + 1}`,
      title: getDefaultTitle(index),
      summary: getDefaultSummary(index),
      published_at: new Date(Date.now() - index * 86400000).toISOString(),
      image,
      label: labels[index],
      is_headline: index === 0
    }));
  }
});

const getDefaultTitle = (index) => {
  const titles = [
    '《绝区零》「嗯呢快乐!」',
    'KFC × 绝区零联动：「天使」降临 美味OnAir!',
    '《绝区零》3.1版本「漫长的告别」前瞻特别节目预告',
    '雅迪 × 绝区零联名正式开启!高能进击，骑遇新艾利都!',
    '代理人档案：维琳娜',
    '《绝区零》3.0版本「某个梦游者的自白」',
    '代理人档案：诺姆·霍洛维尔',
    '新艾利都城市探索指南',
    '夏日活动「霓虹夜曲」火热进行中'
  ];
  return titles[index] || `资讯 ${index + 1}`;
};

const getDefaultSummary = (index) => {
  const summaries = [
    '绳匠先启！给新艾利都的大家！',
    'KFC联动活动正式开启，限定奖励等你获取',
    '亲爱的绳匠，《绝区零》3.1版本前瞻特别节目，将于7月17日19:30正式播出!',
    '雅迪x绝区零「骑行委托计划」正式上线',
    '罗斯凯利法·外务省重局首席联络员',
    '全新版本正式上线，天空岛篇章开启',
    '罗斯凯利法·外务筹策局的火属性击破代理人',
    '空洞外的都市同样精彩',
    '限定关卡与奖励等你来拿'
  ];
  return summaries[index] || '更多详情请点击查看';
};
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.news-page {
  background: $bg-primary;
  min-height: 100vh;

  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 1.5rem;
  }

  &__card {
    display: flex;
    flex-direction: column;
    background: rgba($bg-secondary, 0.5);
    border: 1px solid rgba($text-primary, 0.1);
    overflow: hidden;
    transition: all 0.3s;

    &:hover {
      border-color: $neon-blue;
      transform: translateY(-4px);
      box-shadow: 0 10px 30px rgba($neon-blue, 0.1);
    }
  }

  &__card-image {
    height: 180px;
    background-size: cover;
    background-position: center;
    position: relative;

    &::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(to bottom, transparent 0%, rgba($bg-primary, 0.9) 100%);
    }
  }

  &__card-content {
    padding: 1.25rem;
    flex: 1;
    display: flex;
    flex-direction: column;
  }

  &__card-tag {
    display: inline-block;
    padding: 0.15rem 0.6rem;
    background: $neon-pink;
    color: #000;
    font-size: 0.65rem;
    font-weight: 700;
    margin-bottom: 0.5rem;
    transform: skewX(-6deg);
  }

  &__card-label {
    display: inline-block;
    padding: 0.15rem 0.5rem;
    background: rgba($neon-blue, 0.2);
    color: $neon-blue;
    font-size: 0.65rem;
    margin-bottom: 0.5rem;
  }

  &__card-content h3 {
    font-size: 1rem;
    font-weight: 600;
    margin-bottom: 0.5rem;
    line-height: 1.3;
  }

  &__card-content p {
    color: $text-muted;
    font-size: 0.85rem;
    line-height: 1.4;
    margin-bottom: 0.75rem;
    flex: 1;
  }

  &__card-content time {
    font-size: 0.75rem;
    color: $text-muted;
  }
}
</style>