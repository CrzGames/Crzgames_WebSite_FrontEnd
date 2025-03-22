<template>
  <section class="flex h-full items-start justify-center p-4 sm:items-center">
    <!-- Contient : Logo, Titre, Sous-titre, Champ de code de vérification -->
    <div class="mx-auto max-w-lg">
      <div class="flex flex-col gap-4">
        <!-- Logo -->
        <CrzLogo :size="50" class="mb-2 mt-8 justify-center" large />

        <!-- Titre -->
        <h1 class="text-center text-2xl font-bold sm:text-3xl">Account Verification</h1>

        <!-- Explique à l'utilisateur que le code de vérification a été envoyé à son email affiché -->
        <h2 class="mb-3 text-center text-sm sm:text-base">
          Enter the security code sent to :
          <b style="color: rgb(224, 161, 0)">{{ email }}</b>
        </h2>

        <!-- Champ de code de vérification -->
        <PinCode @confirm="handleVerify" />
      </div>
    </div>

    <!-- Modal qui s'affiche si le code de vérification est invalide -->
    <CrzConfirmModal
      :show="showModal"
      :title="'Code activation invalid'"
      :message="'The activation code to activate the account is invalid. Please check your email for the verification code or click the Confirm button to resend an activation code by email.'"
      @update:show="showModal = $event"
      @ok="resendMailCodeActivationAccount"
      @cancel="showModal = false"
    />
  </section>
</template>

<script lang="ts" setup>
import { setMeta } from '@/plugins/crz-seo'
import PinCode from '@/components/PinCode/PinCode.vue'
import { onMounted, ref } from 'vue'
import { useAuthStore } from '@/stores/auth.store'
import CrzLogo from '@/components/common/ui/CrzLogo.vue'
import type { Ref } from 'vue'
import CrzConfirmModal from '@/components/common/modals/CrzConfirmModal.vue'
import AuthService from '@/core/services/AuthService'

/* SEO */
setMeta({
  title: 'Account Verification',
})

/* STORES */
const authStore: any = useAuthStore()

/* REFS */
/**
 * L'email de l'utilisateur à vérifier
 * @type {Ref<string | undefined>}
 */
const email: Ref<string | undefined> = ref(undefined)

/**
 * Affiche la modal de confirmation de renvoi du code
 * True si la modal est affichée, false sinon
 * @type {Ref<boolean>}
 */
const showModal: Ref<boolean> = ref(false)

/* HOOKS */
/**
 * onMounted hook
 * @returns {Promise<void>}
 */
onMounted(async (): Promise<void> => {
  // Récupère l'email de l'utilisateur à vérifier depuis l'url
  email.value = new URLSearchParams(window.location.search).get('email') || authStore.tempVerifyEmail
})

/* METHODS */
/**
 * Vérifie le code pour valider le compte
 * @param {string} code - Le code de vérification
 * @returns {Promise<void>}
 */
const handleVerify: (code: string) => Promise<void> = async (code: string): Promise<void> => {
  if (!email.value) return

  try {
    await authStore.validateAccount(Number(code), email.value)
  } catch (error: any) {
    if (error.response && error.response.data && error.response.data === 'Invalid code') {
      showModal.value = true
    }
  }
}

/**
 * Renvoie un mail de code d'activation de compte
 * @returns {Promise<void>}
 */
const resendMailCodeActivationAccount: () => Promise<void> = async (): Promise<void> => {
  if (!email.value) return

  await AuthService.resendNewCodeVerificationAccount(email.value)
  showModal.value = false
}
</script>
