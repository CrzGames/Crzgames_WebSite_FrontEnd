<template>
  <li class="flex max-w-2xl justify-start gap-x-2 sm:gap-x-4">
    <CrzAvatar :photo="isSupport ? supportPhoto : undefined" :name="user.username" />
    <div class="grow space-y-3">
      <!-- Card -->
      <div
        class="card-bubble grid gap-2 rounded-lg border-gray-700 p-4 shadow-sm"
        :class="isSupport ? 'bg-slate-900' : 'bg-blue-600'"
      >
        <h4 class="flex flex-wrap items-center justify-between gap-2">
          <span class="text-sm font-bold">
            {{
              isSupport
                ? `Support (${props.user.username})`
                : authStore.user?.id === props.user.id
                  ? `You (${props.user.username})`
                  : props.user.username
            }}
          </span>
          <span class="text-sm text-zinc-300">{{ dateToStr(props.date) }}</span>
        </h4>
        <p class="text-sm">
          {{ props.message }}
        </p>
      </div>
      <!-- End Card -->
    </div>
  </li>
</template>

<script lang="ts" setup>
import UserModel from '@/core/models/UserModel'
import CrzAvatar from '@/components/common/ui/CrzAvatar.vue'
import { dateToStr } from '@/core/utils/dateUtils'
import { useAuthStore } from '@/stores/auth.store'

/* PROPS */
const props = defineProps({
  message: {
    type: String,
    required: true,
  },
  date: {
    type: String,
    required: true,
  },
  user: {
    type: Object as () => UserModel,
    required: true,
  },
  isSupport: {
    type: Boolean,
    default: false,
  },
})
const supportPhoto = '/favicon.ico'

/* STORE */
const authStore = useAuthStore()
</script>

<style lang="scss" scoped>
.card-bubble {
  max-width: 450px; // Limite supérieure de la largeur de la bulle
  min-width: 100px; // Largeur minimale pour éviter des bulles trop petites
  width: max-content; // Permet à la largeur de s'ajuster au contenu
  word-wrap: break-word; // Assure que le texte long passe à la ligne
  word-break: break-all; // Assure que les mots ne débordent pas
}

@media (max-width: 768px) {
  .card-bubble {
    max-width: 450px;
    min-width: 100px;
    width: 100%; // ajustez à 100% au lieu de max-content
    word-wrap: break-word;
    word-break: break-all;

    @media (max-width: 768px) {
      max-width: 95%; // Ajustez à 95% pour assurer une marge
      min-width: 60%;
    }
  }
}

@media (max-width: 768px) {
  .CrzAvatar {
    width: 30px;
    height: 30px;
  }
}
</style>
