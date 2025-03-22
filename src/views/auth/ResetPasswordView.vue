<template>
  <div class="flex w-full flex-col gap-4">
    <!-- Formulaire de réinitialisation du mot de passe -->
    <ResetPasswordForm />

    <!-- Lien pour retourner à la page de connexion -->
    <h6 class="mt-6 flex h-full flex-wrap items-center justify-center gap-2 text-sm font-medium">
      You haven't lost your password?
      <CrzLink class="text-sm" :link="{ name: 'login', query: $route.query }"> Login </CrzLink>
    </h6>
  </div>
</template>

<script lang="ts" setup>
import ResetPasswordForm from '@/components/forms/ResetPasswordForm.vue'
import { setMeta } from '@/plugins/crz-seo'
import CrzLink from '@/components/common/core/CrzLink.vue'

/* SEO */
setMeta({
  title: 'Reset Password',
})
</script>
