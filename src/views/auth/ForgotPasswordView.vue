<template>
  <div class="flex w-full flex-col gap-4">
    <!-- Formulaire de réinitialisation du mot de passe -->
    <ForgotPasswordForm @success="showSuccess = true" v-if="!showSuccess" />

    <!-- Message de succès, affiché après l'envoi de l'email de réinitialisation, s'affiche à la place du formulaire -->
    <div class="grid gap-4" v-else>
      <!-- Icone de succès + titre qui indique que l'email a été envoyé -->
      <div class="flex items-center justify-center gap-3">
        <h1 class="text-center text-3xl font-medium">Email sent</h1>
        <CrzIcon name="check-square" color="#00f593" mode="stroke" />
      </div>

      <!-- Message qui explique à l'utilisateur que l'email a été envoyé -->
      <p>
        An email has been sent to you with a link to reset your password. <br />
        To choose a new password and validate your request, click on the link in the email.
      </p>
    </div>

    <!-- Lien pour retourner à la page de connexion -->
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
/**
 * Affiche le message de succès après l'envoi de l'email de réinitialisation
 * @type {Ref<boolean>}
 */
const showSuccess: Ref<boolean> = ref(false)
</script>
