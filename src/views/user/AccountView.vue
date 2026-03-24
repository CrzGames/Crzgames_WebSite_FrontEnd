<template>
  <main class="relative z-20">
    <!-- Titre de la page -->
    <h1 class="mt-6 text-center text-2xl font-bold uppercase md:text-3xl">Account Settings</h1>

    <!-- Section du formulaire -->
    <div class="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <!-- Description de la section, concernant la gestion du profil -->
      <div class="rounded-xl border border-gray-700 bg-slate-900 p-4 shadow sm:p-7">
        <div class="mb-8">
          <h2 class="text-xl font-bold text-gray-200">Profile</h2>
          <p class="text-sm text-gray-300">Manage your username, password and email.</p>
        </div>

        <!-- Formulaire de modification du profil -->
        <Form v-slot="{ meta }" @submit="updateUser">
          <div class="grid gap-8">
            <!-- Champ pour le nom d'utilisateur + Label du champ -->
            <div class="grid items-center gap-2 sm:grid-cols-12 sm:gap-6">
              <!-- Label pour le nom d'utilisateur -->
              <div class="sm:col-span-3">
                <label for="af-account-email" class="inline-block text-gray-200"> Username </label>
              </div>

              <!-- Input pour le nom d'utilisateur -->
              <div class="sm:col-span-9">
                <CrzInput
                  :value="user?.username || ''"
                  @update:value="user ? (user.username = $event) : null"
                  type="username"
                  id="username"
                  rules="required"
                  placeholder="username"
                />
              </div>
            </div>

            <!-- Champ pour le mot de passe + Label du champ -->
            <div class="grid items-center gap-2 sm:grid-cols-12 sm:gap-6">
              <!-- Label pour le mot de passe -->
              <div class="sm:col-span-3">
                <label for="af-account-email" class="inline-block text-gray-200"> Password </label>
              </div>

              <!-- Lien pour réinitialiser le mot de passe -->
              <div class="sm:col-span-9">
                <button
                  type="button"
                  class="inline-flex items-center gap-x-1.5 font-medium text-blue-400 decoration-2 underline-offset-4 hover:underline disabled:cursor-not-allowed disabled:opacity-60"
                  :disabled="buttonSendResetPasswordLoading"
                  @click="sendResetPasswordEmail"
                >
                  {{ buttonSendResetPasswordLoading ? 'Sending...' : 'Reset my password' }}
                </button>
              </div>
            </div>

            <!-- Champ pour l'email + Label du champ -->
            <div class="grid items-center gap-2 sm:grid-cols-12 sm:gap-6">
              <!-- Label pour l'email -->
              <div class="sm:col-span-3">
                <label for="af-account-email" class="inline-block text-gray-200"> Email </label>
              </div>

              <!-- Lien pour modifier l'email -->
              <div class="sm:col-span-9">
                <button
                  type="button"
                  class="inline-flex items-center gap-x-1.5 font-medium text-blue-400 decoration-2 underline-offset-4 hover:underline disabled:cursor-not-allowed disabled:opacity-60"
                  :disabled="buttonSendResetEmailLoading"
                  @click="sendResetEmail"
                >
                  {{ buttonSendResetEmailLoading ? 'Sending...' : 'Change my email' }}
                </button>
              </div>
            </div>
          </div>

          <!-- Bouton de soumission du formulaire -->
          <div class="mt-5 flex justify-end gap-x-2">
            <CrzButton :disabled="!meta.valid" :load="buttonLoading" type="submit">
              {{ buttonLoading ? 'Loading...' : 'Save changes' }}
            </CrzButton>
          </div>
        </Form>
      </div>
    </div>
  </main>
</template>

<script lang="ts" setup>
import CrzInput from '@/components/common/core/CrzInput.vue'
import { ref } from 'vue'
import type { Ref } from 'vue'
import { useAuthStore } from '@/stores/auth.store'
import CrzButton from '@/components/common/core/CrzButton.vue'
import { Form } from 'vee-validate'
import { useUserStore } from '@/stores/user.store'
import UserModel from '@/core/models/UserModel'
import { setMeta } from '@/plugins/crz-seo'
import { notify } from '@/plugins/notyf'
import { onMounted } from 'vue'

/* SEO */
setMeta({
  title: 'Account',
})

/* REFS */
/**
 * Le user actuellement connecté
 * @type {Ref<UserModel | undefined>}
 */
const user: Ref<UserModel | undefined> = ref(useAuthStore().user)

/**
 * Un loader qui s'affiche lors de la soumission du formulaire
 * @type {Ref<boolean>}
 */
const buttonLoading: Ref<boolean> = ref(false)
const buttonSendResetPasswordLoading: Ref<boolean> = ref(false)
const buttonSendResetEmailLoading: Ref<boolean> = ref(false)

/* STORE */
const authStore = useAuthStore()

/* HOOKS */
onMounted(async (): Promise<void> => {
  await authStore.fetchUser()
  user.value = authStore.user
})

/* METHODS */
/**
 * Permet de mettre à jour les informations de l'utilisateur
 * @returns {Promise<void>}
 */
const updateUser: () => Promise<void> = async (): Promise<void> => {
  // Affiche le loader sur le bouton, pour indiquer que la requête est en cours
  buttonLoading.value = true

  // Met à jour l'utilisateur en base de données et affiche une notification
  if (!!user.value) {
    await useUserStore().updateUser(user.value)
    notify.success('User updated successfully')
  }

  // Remet le loader à false pour permettre de soumettre à nouveau le formulaire
  buttonLoading.value = false
}
/**
 * Envoie directement un email de réinitialisation du mot de passe
 * à l'utilisateur connecté.
 */
const sendResetPasswordEmail: () => Promise<void> = async (): Promise<void> => {
  await authStore.fetchUser()
  const currentEmail: string | undefined = authStore.user?.email || user.value?.email

  if (!currentEmail) {
    notify.error('Unable to find your current email address')
    return
  }

  buttonSendResetPasswordLoading.value = true

  try {
    await authStore.forgotPassword(currentEmail)
  } finally {
    buttonSendResetPasswordLoading.value = false
  }
}

/**
 * Envoie directement un email de modification d'adresse email
 * à l'utilisateur connecté.
 */
const sendResetEmail: () => Promise<void> = async (): Promise<void> => {
  await authStore.fetchUser()
  const currentEmail: string | undefined = authStore.user?.email || user.value?.email

  if (!currentEmail) {
    notify.error('Unable to find your current email address')
    return
  }

  buttonSendResetEmailLoading.value = true

  try {
    await authStore.modifyEmail(currentEmail)
  } finally {
    buttonSendResetEmailLoading.value = false
  }
}
</script>

