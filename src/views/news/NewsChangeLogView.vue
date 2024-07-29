<template>
  <div class="relative z-20 min-h-screen">
    <div class="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <div class="py-8 lg:pr-8">
        <div class="space-y-5 lg:space-y-8">
          <CrzLink
            v-if="gameChangeLogStore.gameChangeLog.game?.title"
            :to="`/news/${gameChangeLogStore.gameChangeLog.game?.title}`"
            class="flex items-center gap-x-2"
          >
            <CrzIcon :width="20" :height="20" mode="stroke" name="chevron-left" />
            {{ gameChangeLogStore.gameChangeLog.game?.title }} news
          </CrzLink>

          <h2 class="text-3xl font-bold lg:text-5xl dark:text-white">
            {{ gameChangeLogStore.gameChangeLog.game?.title }} changelog
            {{ gameChangeLogStore.gameChangeLog.version }}
          </h2>

          <div class="flex items-center gap-x-5">
            <p
              v-if="gameChangeLogStore.gameChangeLog.release_date"
              class="text-xs text-gray-800 sm:text-sm dark:text-gray-200"
            >
              {{ dateToStr(gameChangeLogStore.gameChangeLog.release_date) }}
            </p>
          </div>

          <div v-if="gameChangeLogStore.gameChangeLog.content" v-html="gameChangeLogStore.gameChangeLog.content" />
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import CrzLink from '@/components/common/core/CrzLink.vue'
import { useRoute } from 'vue-router'
import { setMeta } from '@/plugins/crz-seo'
import { useGameChangeLogStore } from '@/stores/gameChangeLog.store'
import { dateToStr } from '@/core/utils/dateUtils'
import CrzIcon from '@/components/common/ui/CrzIcon.vue'
import type { RouteLocationNormalizedLoaded } from 'vue-router'
import { onMounted } from 'vue'

/* STORE */
const gameChangeLogStore = useGameChangeLogStore()

/* ROUTE */
const route: RouteLocationNormalizedLoaded = useRoute()

/* PARAMS ROUTE */
const gameId: number = Number(route.params.gameId)
const gameTitle: string | string[] = route.params.gameTitle

/* SEO */
setMeta({
  title: `${gameTitle} news and update`,
})

/* HOOKS */
/**
 * Fetch game changelog by id
 * @returns {Promise<void>}
 */
onMounted(async (): Promise<void> => {
  await gameChangeLogStore.fetchChangeLogById(gameId)

  const gameChangeLogTitle: string = gameChangeLogStore.gameChangeLog.game?.title
  const gameChangeLogVersion: string = gameChangeLogStore.gameChangeLog.version
  if (gameChangeLogTitle && gameChangeLogVersion) {
    setMeta({
      title: `${gameChangeLogTitle} changelog ${gameChangeLogVersion}`,
    })
  }
})
</script>
