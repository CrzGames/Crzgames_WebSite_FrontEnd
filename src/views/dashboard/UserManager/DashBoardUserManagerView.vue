<template>
  <div>
    <!-- Tableau des utilisateurs -->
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
const userStore: any = useUserStore()
const userRoleStore: any = useUserRoleStore()

/* HOOKS */
/**
 * hook onMounted
 * @returns {Promise<void>}
 */
onMounted(async (): Promise<void> => {
  await Promise.all([userRoleStore.fetchAllUserRoles(), userStore.fetchAllUsers()])
})

/* METHODS */
/**
 * Met à jour le rôle d'un utilisateur
 * @param {UserModel} params.user - L'utilisateur
 * @param {UserRoleModel} params.userRole - Le rôle de l'utilisateur
 * @returns {Promise<void>}
 */
const onUpdateUserRole: (params: { user: UserModel; userRole: UserRoleModel }) => Promise<void> = async (params: {
  user: UserModel
  userRole: UserRoleModel
}): Promise<void> => {
  await userStore.updateUserRole(params.user.id, params.userRole.id)
}
</script>
