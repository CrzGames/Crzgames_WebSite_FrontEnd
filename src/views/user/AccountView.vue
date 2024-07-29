<template>
  <div class="relative z-20">
    <!-- Page Title -->
    <h1 class="mt-6 text-center text-2xl font-bold uppercase md:text-3xl">Account Settings</h1>

    <!-- Card Section -->
    <div class="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <!-- Card -->
      <div class="rounded-xl border border-gray-700 bg-slate-900 p-4 shadow sm:p-7">
        <div class="mb-8">
          <h2 class="text-xl font-bold text-gray-200">Profile</h2>
          <p class="text-sm text-gray-300">Manage your username, password and email.</p>
        </div>

        <Form v-slot="{ meta }" @submit="updateUser">
          <!-- Grid -->
          <div class="grid gap-8">
            <div class="grid items-center gap-2 sm:grid-cols-12 sm:gap-6">
              <!-- End Col -->

              <div class="sm:col-span-3">
                <label for="af-account-email" class="inline-block text-gray-200"> Username </label>
              </div>
              <!-- End Col -->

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
              <!-- End Col -->
            </div>

            <div class="grid items-center gap-2 sm:grid-cols-12 sm:gap-6">
              <div class="sm:col-span-3">
                <label for="af-account-email" class="inline-block text-gray-200"> Password </label>
              </div>

              <div class="sm:col-span-9">
                <CrzLink :to="{ name: 'forgot-password' }">Reset my password</CrzLink>
              </div>
            </div>

            <div class="grid items-center gap-2 sm:grid-cols-12 sm:gap-6">
              <div class="sm:col-span-3">
                <label for="af-account-email" class="inline-block text-gray-200"> Email </label>
              </div>

              <div class="sm:col-span-9">
                <CrzLink :to="{ name: 'modify-email' }">Change my email</CrzLink>
              </div>
            </div>
          </div>
          <div class="mt-5 flex justify-end gap-x-2">
            <CrzButton :disabled="!meta.valid" :load="buttonLoading" type="submit">
              {{ buttonLoading ? 'Loading...' : 'Save changes' }}
            </CrzButton>
          </div>
        </Form>
      </div>
      <!-- End Card -->
    </div>
    <!-- End Card Section -->
  </div>
</template>

<script lang="ts" setup>
import CrzLink from '@/components/common/core/CrzLink.vue'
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

/* SEO */
setMeta({
  title: 'Account',
})

/* REFS */
const user: Ref<UserModel | undefined> = ref(useAuthStore().user)
const buttonLoading: Ref<boolean> = ref(false)

/* METHODS */
/**
 * Update user information in the store
 * @returns {Promise<void>}
 */
const updateUser = async (): Promise<void> => {
  const updatingUser: UserModel | undefined = user.value
  buttonLoading.value = true
  if (updatingUser) {
    await useUserStore().updateUser(updatingUser)
    notify.success('User updated successfully')
  }

  buttonLoading.value = false
}
</script>
