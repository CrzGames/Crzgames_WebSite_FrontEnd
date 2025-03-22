<template>
  <div class="flex w-full flex-col gap-4">
    <!-- Formulaire de connexion -->
    <div class="flex flex-col gap-4">
      <LoginForm />
    </div>

    <!-- Lien pour créer un compte -->
    <h6 class="mt-6 flex h-full flex-wrap items-center justify-center gap-2 text-sm font-medium">
      You do not have an account ?
      <CrzLink class="text-sm" :link="{ name: 'signup', query: $route.query }"> Signup </CrzLink>
    </h6>

    <!-- Lien pour réinitialiser le mot de passe -->
    <h6 class="mt-6 flex h-full flex-wrap items-center justify-center gap-2 text-sm font-medium">
      Did you forget your password?
      <CrzLink class="text-sm" :link="{ name: 'forgot-password', query: $route.query }"> Forgot Password </CrzLink>
    </h6>
  </div>
</template>

<script lang="ts" setup>
import { setMeta } from '@/plugins/crz-seo'
import LoginForm from '@/components/forms/LoginForm.vue'
import CrzLink from '@/components/common/core/CrzLink.vue'

/* SEO */
setMeta({
  title: 'Login',
})
</script>
