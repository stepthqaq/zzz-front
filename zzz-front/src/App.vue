<template>
  <router-view v-slot="{ Component }">
    <PageTransition>
      <component :is="Component" />
    </PageTransition>
  </router-view>
</template>

<script setup>
import PageTransition from '@/components/layout/PageTransition.vue';
</script>

<style></style>
