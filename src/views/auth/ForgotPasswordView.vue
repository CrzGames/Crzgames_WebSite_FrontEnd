<template>
  <div class="flex w-full flex-col gap-4">
    <ForgotPasswordForm @success="showSuccess = true" v-if="!showSuccess" />
    <div class="grid gap-4" v-else>
      <div class="flex items-center justify-center gap-3">
        <h1 class="text-center text-3xl font-medium">Email envoyé</h1>
        <CrzIcon name="check-square" color="#00f593" mode="stroke" />
      </div>
      <p>
        Un email vous a été envoyé avec un lien pour réinitialiser votre mot de passe. Pour choisir un nouveau mot de
        passe et valider votre demande, cliquez sur le lien dans l'email.
      </p>
    </div>

    <h6 class="mt-6 flex h-full flex-wrap items-center justify-center gap-2 text-sm font-medium">
      You haven't lost your password?
      <CrzLink class="text-sm" :link="{ name: 'login', query: $route.query }"> Login </CrzLink>
    </h6>
  </div>
</template>

<script lang="ts" setup>
import ForgotPasswordForm from '@/components/forms/ForgotPasswordForm.vue'
import { setMeta } from '@/plugins/crz-seo'
import { ref } from 'vue'
import CrzLink from '@/components/common/core/CrzLink.vue'
import CrzIcon from '@/components/common/ui/CrzIcon.vue'
import type { Ref } from 'vue'

/* SEO */
setMeta({
  title: 'Forgot Password',
})

/* REFS */
const showSuccess: Ref<boolean> = ref(false)
</script>
