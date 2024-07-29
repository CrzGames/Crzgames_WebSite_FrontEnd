<template>
  <div>
    <UserTable
      :users="userStore.users"
      :user-role="userRoleStore.userRoles"
      @update:selectedUserRole="onUpdateUserRole($event)"
    />
  </div>
</template>

<script lang="ts" setup>
import UserTable from '@/components/tables/UserTable.vue'
import { useUserStore } from '@/stores/user.store'
import { onMounted } from 'vue'
import { useUserRoleStore } from '@/stores/userRole.store'
import UserModel from '@/core/models/UserModel'
import UserRoleModel from '@/core/models/UserRoleModel'
import { setMeta } from '@/plugins/crz-seo'

/* SEO */
setMeta({
  title: `Dashboard User Manager`,
})

/* STORE */
const userStore = useUserStore()
const userRoleStore = useUserRoleStore()

/* HOOKS */
onMounted(async (): Promise<void> => {
  await Promise.all([userRoleStore.fetchAllUserRoles(), userStore.fetchAllUsers()])
})

/* METHODS */
/**
 * Update the user role
 * @param {UserModel} params.user - The user
 * @param {UserRoleModel} params.userRole - The user role
 * @returns {Promise<void>}
 */
const onUpdateUserRole: (params: { user: UserModel; userRole: UserRoleModel }) => Promise<void> = async (params: {
  user: UserModel
  userRole: UserRoleModel
}): Promise<void> => {
  await userStore.updateUserRole(params.user.id, params.userRole.id)
}
</script>
