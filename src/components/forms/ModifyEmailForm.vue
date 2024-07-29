<template>
  <Form v-slot="{ meta }" class="flex flex-col gap-6" @submit="sendEmail">
    <CrzInput
      v-model:value="email"
      type="email"
      id="email"
      label="Old Email"
      rules="required|email"
      placeholder="email@crzgames.com"
    />

    <CrzButton :disabled="!meta.valid" :load="buttonLoading" type="submit">
      {{ buttonLoading ? 'Loading...' : 'Continue' }}
    </CrzButton>
  </Form>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth.store'
import CrzInput from '@/components/common/core/CrzInput.vue'
import { Form } from 'vee-validate'
import CrzButton from '@/components/common/core/CrzButton.vue'

/*REFS*/
const email = ref('')
const buttonLoading = ref(false)

const sendEmail = async () => {
  buttonLoading.value = true
  await useAuthStore().modifyEmail(email.value)
  email.value = ''
  buttonLoading.value = false
}
</script>
