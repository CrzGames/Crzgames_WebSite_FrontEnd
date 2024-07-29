<template>
  <CrzSelect
    class="w-28"
    id="userRoles"
    :options="selectOptions"
    :modelValue="selectedUserRole"
    @update:modelValue="onSelectRole"
  />
</template>

<script lang="ts" setup>
import CrzSelect from '@/components/common/core/CrzSelect.vue'
import type { SelectOption } from '@/components/common/core/CrzSelect.vue'
import { computed } from 'vue'
import type UserRoleModel from '@/core/models/UserRoleModel'
import { useUserRoleStore } from '@/stores/userRole.store'

const userRolesStores = useUserRoleStore()

/* PROPS */
const props = defineProps({
  userId: { type: Number, default: 0 },
  idUserRoles: { type: Number, default: 0 },
})

/* REFS */
const selectOptions = computed(() => {
  return userRolesStores.userRoles?.map((cat) => ({ value: cat.id, label: cat.name })) || []
})
const selectedUserRole = computed(() => {
  const selectedUserRole: UserRoleModel | undefined = userRolesStores.userRoles?.find(
    (userRoles: UserRoleModel) => userRoles.id === props.idUserRoles,
  )
  if (selectedUserRole) {
    return { value: selectedUserRole.id, label: selectedUserRole.name }
  }
  return undefined
})

/* EMIT */
const emit = defineEmits<{
  'update:selectedRole': [value: UserRoleModel]
}>()

/* WATCH */
const onSelectRole = (item: SelectOption) => {
  if (userRolesStores.userRoles) {
    const userRole: UserRoleModel | undefined = userRolesStores.userRoles?.find((cat) => cat.id === item.value)
    if (userRole) {
      emit('update:selectedRole', userRole)
    }
  }
}
</script>
