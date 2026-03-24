<template>
  <Form v-slot="{ meta }" class="flex flex-col gap-6" @submit="resetPassword">
    <CrzInput
      v-model:value="data.newPassword"
      type="password"
      id="password"
      label="Password"
      rules="required|complex_password"
    />
    <CrzInput
      v-model:value="data.newPassword_confirmation"
      type="password"
      id="password_confirmation"
      label="Confirm password"
      rules="required|confirmed:@password"
    />

    <CrzButton :disabled="!meta.valid" :load="buttonLoading" type="submit">
      {{ buttonLoading ? 'Loading...' : 'Continue' }}
    </CrzButton>

    <CrzConfirmModal
      :show="showModal"
      :title="'Password Reset Link Expired'"
      :message="'Your password reset link has expired due to security reasons. Please request a new link to continue with your password reset process.'"
      @update:show="showModal = $event"
      @ok="showModal = false"
      @cancel="showModal = false"
    />
    <CrzConfirmModal
      :show="showModal2"
      :title="'Password Change Unsuccessful'"
      :message="'The new password you have entered is identical to your current password. Please choose a different password to ensure your account security and to successfully update your password.'"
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
  newPassword: '',
  newPassword_confirmation: '',
})
const buttonLoading: Ref<boolean> = ref(false)
const showModal: Ref<boolean> = ref(false)
const showModal2: Ref<boolean> = ref(false)

/* ROUTE */
const route: RouteLocationNormalizedLoaded = useRoute()

/* METHODS */
const resetPassword: () => Promise<void> = async (): Promise<void> => {
  buttonLoading.value = true
  data.value.token = route.query.resetPasswordToken?.toString() || ''

  // Si cela renvoie : Token expired, afficher la moda
  try {
    await useAuthStore().resetPassword(data.value)
  } catch (error: any) {
    const apiMessage: string =
      error?.response?.data?.message ||
      error?.response?.data?.errors?.[0]?.message ||
      (typeof error?.response?.data === 'string' ? error.response.data : '')

    if (apiMessage === 'Token expired') {
      buttonLoading.value = false
      showModal.value = true
    } else if (apiMessage === 'New password cannot be same as old password') {
      buttonLoading.value = false
      showModal2.value = true
    } else {
      console.error(error)
    }
  } finally {
    buttonLoading.value = false
  }
}
</script>
