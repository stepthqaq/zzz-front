<template>
  <div class="admin-login">
    <form class="admin-login__form" @submit.prevent="handleLogin">
      <h1>管理后台</h1>
      <input v-model="form.username" placeholder="用户名" required />
      <input v-model="form.password" type="password" placeholder="密码" required />
      <p v-if="error" class="error">{{ error }}</p>
      <button type="submit">登录</button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { adminLogin } from '@/api/auth';

const router = useRouter();
const form = ref({ username: '', password: '' });
const error = ref('');

const handleLogin = async () => {
  error.value = '';
  try {
    const res = await adminLogin(form.value);
    localStorage.setItem('admin_token', res.data.token);
    router.push('/admin');
  } catch (e) {
    error.value = e.message || '登录失败';
  }
};
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;
@use '@/assets/styles/mixins' as *;

.admin-login {
  min-height: 100vh;
  background: $bg-primary;
  display: flex;
  align-items: center;
  justify-content: center;

  &__form {
    @include film-border;
    padding: 3rem;
    width: 360px;
    transform: skewX(-2deg);

    h1 {
      font-family: $font-display;
      font-style: italic;
      color: $neon-blue;
      text-align: center;
      margin-bottom: 2rem;
    }

    input {
      width: 100%;
      padding: 0.75rem 1rem;
      margin-bottom: 1rem;
      background: rgba(20,20,30,0.9);
      border: 2px solid rgba($neon-blue, 0.4);
      color: $text-primary;
      transform: skewX(2deg);
      &:focus { outline: none; border-color: $neon-blue; }
    }

    button {
      @include graffiti-btn($neon-blue);
      width: 100%;
      margin-top: 0.5rem;
    }

    .error { color: $neon-pink; font-size: 0.85rem; margin-bottom: 0.5rem; }
  }
}
</style>
