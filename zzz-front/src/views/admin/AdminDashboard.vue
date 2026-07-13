<template>
  <div class="admin-dash">
    <header class="admin-dash__header">
      <h1>管理后台</h1>
      <button @click="logout">退出</button>
    </header>
    <nav class="admin-dash__tabs">
      <button v-for="tab in tabs" :key="tab" :class="{ active: activeTab === tab }" @click="activeTab = tab">
        {{ tab }}
      </button>
    </nav>
    <div class="admin-dash__body section">
      <p v-if="activeTab === '资讯'">资讯 CRUD 功能 — 对接 /api/news 接口</p>
      <p v-if="activeTab === '角色'">角色 CRUD 功能 — 对接 /api/characters 接口</p>
      <p v-if="activeTab === '武器'">武器 CRUD 功能 — 对接 /api/weapons 接口</p>
      <p v-if="activeTab === '留言'">留言审核 — 对接 /api/messages/admin 接口</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const activeTab = ref('资讯');
const tabs = ['资讯', '角色', '武器', '留言'];

const logout = () => {
  localStorage.removeItem('admin_token');
  router.push('/admin/login');
};
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.admin-dash {
  min-height: 100vh;
  background: $bg-primary;

  &__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1.5rem 2rem;
    border-bottom: 1px solid rgba($neon-blue, 0.2);
    h1 { font-family: $font-display; font-style: italic; color: $neon-blue; }
    button {
      background: transparent;
      border: 1px solid $neon-pink;
      color: $neon-pink;
      padding: 0.4rem 1rem;
      cursor: pointer;
    }
  }

  &__tabs {
    display: flex;
    gap: 0;
    border-bottom: 1px solid rgba(255,255,255,0.1);
    button {
      padding: 1rem 2rem;
      background: transparent;
      border: none;
      color: $text-muted;
      cursor: pointer;
      border-bottom: 2px solid transparent;
      &.active { color: $neon-blue; border-bottom-color: $neon-blue; }
    }
  }

  &__body p { color: $text-muted; padding: 2rem 0; }
}
</style>
