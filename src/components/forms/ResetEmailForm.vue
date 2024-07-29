<template>
  <Form v-slot="{ meta }" class="flex flex-col gap-6" @submit="resetEmail">
    <CrzInput
      v-model:value="data.newEmail"
      type="email"
      id="email"
      label="New Email"
      rules="required|email"
      placeholder="email@crzgames.com"
    />

    <CrzButton :disabled="!meta.valid" :load="buttonLoading" type="submit">
      {{ buttonLoading ? 'Loading...' : 'Continue' }}
    </CrzButton>

    <CrzConfirmModal
      :show="showModal"
      :title="'Email Verification Link Expired'"
      :message="'Your email verification link has expired due to security reasons. Please request a new link to continue with your email verification process. This is necessary to ensure your email address is valid and to protect your account security.'"
      @update:show="showModal = $event"
      @ok="showModal = false"
      @cancel="showModal = false"
    />
    <CrzConfirmModal
      :show="showModal2"
      :title="'Email Update Unsuccessful'"
      :message="'The email address you have entered is already in use by another account. Please use a different email address to update your account. This is necessary to maintain the uniqueness of each user account and to ensure the security of account information.'"
      @update:show="showModal2 = $event"
      @ok="showModal2 = false"
      @cancel="showModal2 = false"
    />
  </Form>
</template>

<script lang="ts" setup>
import { Form } from 'vee-validate'
import { type Ref, ref } from 'vue'
import { useAuthStore } from '@/stores/auth.store'
import { useRoute } from 'vue-router'
import CrzInput from '@/components/common/core/CrzInput.vue'
import CrzButton from '@/components/common/core/CrzButton.vue'
import CrzConfirmModal from '@/components/common/modals/CrzConfirmModal.vue'
import { RouteLocationNormalizedLoaded } from 'vue-router'

/* REFS */
const data = ref({
  token: '',
  newEmail: '',
})
const buttonLoading: Ref<boolean> = ref(false)
const showModal: Ref<boolean> = ref(false)
const showModal2: Ref<boolean> = ref(false)

/* ROUTE */
const route: RouteLocationNormalizedLoaded = useRoute()

/* METHODS */
const resetEmail: () => Promise<void> = async (): Promise<void> => {
  buttonLoading.value = true
  data.value.token = route.query.resetPasswordToken?.toString() || ''

  // Si cela renvoie : Token expired, afficher la modal
  try {
    await useAuthStore().resetEmail(data.value)
  } catch (error: any) {
    if (error.response.data === 'Token expired') {
      buttonLoading.value = false
      showModal.value = true
    } else if (error.response.data.errors[0].message === 'This new email is already in use') {
      buttonLoading.value = false
      showModal2.value = true
    }
  } finally {
    buttonLoading.value = false
  }
}
</script>
