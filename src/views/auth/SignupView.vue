<template>
  <div class="flex flex-col gap-4">
    <!-- Formulaire d'inscription -->
    <SignupForm />

    <!-- Lien pour se connecter -->
    <h6 class="mt-6 flex h-full flex-wrap items-center justify-center gap-2 text-sm font-medium">
      Already have an account ?
      <CrzLink class="text-sm" :link="{ name: 'login', query: $route.query }"> Login </CrzLink>
    </h6>
  </div>
</template>

<script lang="ts" setup>
import { setMeta } from '@/plugins/crz-seo'
import SignupForm from '@/components/forms/SignupForm.vue'
import CrzLink from '@/components/common/core/CrzLink.vue'

/* SEO */
setMeta({
  title: 'Signup',
})
</script>
