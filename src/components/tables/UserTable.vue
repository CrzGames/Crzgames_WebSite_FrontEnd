<template>
  <CrzTable
    :searchTerms="searchTerms"
    @update:searchTerms="searchTerms = $event"
    :items="filteredUsers"
    :fields="fields"
  >
    <template v-slot:[`userRole.name`]="{ item }">
      <SelectUserRole
        v-if="props.userRole"
        :options="selectOptions"
        :modelValue="selectedUserRole(item as UserModel)"
        @update:modelValue="onSelectUserRole(item as UserModel, $event)"
      />
    </template>

    <template #createdAt="{ item }">
      {{ dateToStr(getUserCreatedAt(item as UserModel)) }}
    </template>
  </CrzTable>
</template>

<script lang="ts" setup>
import { dateToStr } from '@/core/utils/dateUtils'
import CrzTable from '@/components/common/core/CrzTable.vue'
import type { Ref, PropType } from 'vue'
import { onMounted, ref, watch } from 'vue'
import UserModel from '@/core/models/UserModel'
import UserRoleModel from '@/core/models/UserRoleModel'
import { computed } from 'vue'
import SelectUserRole from '@/components/inputs/SelectUserRole.vue'

/* PROPS */
const props = defineProps({
  users: {
    type: Array as PropType<UserModel[]>,
    required: true,
  },
  userRole: {
    type: Array as PropType<UserRoleModel[]>,
    required: true,
  },
  load: {
    type: Boolean,
    default: false,
  },
})

/* REFS */
const searchTerms = ref('')
const filteredUsers: Ref<UserModel[]> = ref([])

const selectOptions = computed(() => {
  return props.userRole?.map((cat) => ({ value: cat.id, label: cat.name })) || []
})

/* EMIT */
const emit = defineEmits<{
  'update:selectedUserRole': [params: { user: UserModel; userRole: UserRoleModel }]
}>()

/* METHODS */
const selectedUserRole = (user: UserModel) => {
  const selectedUserRole: UserRoleModel | undefined = props.userRole
    ? props.userRole.find((userRole: UserRoleModel) => userRole.id === user.userRole.id)
    : undefined
  if (selectedUserRole) {
    return { value: selectedUserRole.id, label: selectedUserRole.name }
  }
  return undefined
}

const onSelectUserRole = (user: UserModel, item: { label: string; value: number | string }) => {
  if (props.userRole) {
    const userRole: UserRoleModel | undefined = props.userRole?.find((cat) => cat.id === item.value)

    if (userRole) {
      emit('update:selectedUserRole', {
        user,
        userRole,
      })
      user.userRole = userRole
    }
  }
}

const getUserCreatedAt = (user: UserModel): string => {
  const userWithCamelCase = user as UserModel & { createdAt?: string }
  return userWithCamelCase.createdAt ?? user.created_at ?? ''
}

/* WATCHERS */
watch(
  () => searchTerms.value,
  () => {
    if (props.users) {
      filteredUsers.value = props.users.filter((user) => {
        return (
          user.username.toLowerCase().includes(searchTerms.value.toLowerCase()) ||
          user.email.toLowerCase().includes(searchTerms.value.toLowerCase())
        )
      })
    }
  },
)

watch(
  () => props.users,
  () => {
    if (props.users) {
      filteredUsers.value = props.users
    }
  },
  { deep: true },
)

/* LIFECYCLE */
onMounted(() => {
  if (props.users) {
    filteredUsers.value = props.users
  }
})

/* DATAS */
const fields = [
  {
    key: 'id',
    label: 'User id',
  },
  {
    key: 'username',
    label: 'Username',
  },
  {
    key: 'email',
    label: 'Email',
  },
  {
    key: 'userRole.name',
    label: 'Role',
  },
  {
    key: 'createdAt',
    label: 'Creation Date',
  },
]
</script>
