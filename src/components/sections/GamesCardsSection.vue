<template>
  <section class="relative my-28 space-y-10" :class="[padding]">
    <div class="flex w-full flex-col flex-wrap items-start justify-between gap-6 md:flex-row md:items-center">
      <h1 v-if="title" class="text-center text-2xl font-bold uppercase sm:text-left md:text-3xl">
        {{ title }}
      </h1>
      <CrzTabControl
        v-if="showTab"
        :tabs="gameTabFilters"
        :activeTab="activeTab"
        @update:activeTab="activeTab = $event"
      />
    </div>
    <div
      v-if="props.games"
      class="grid grid-cols-2 items-start justify-center gap-3 sm:grid sm:grid-cols-2 md:grid-cols-3 md:gap-6 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-5 3xl:grid-cols-6 4xl:grid-cols-7"
    >
      <template v-if="filteredGames.length >= 1" v-for="game in filteredGames" :key="game.id">
        <CrzGameCard
          :pictureFileUrl="game.pictureFile?.url"
          :trailerFileUrl="game.trailerFile?.url"
          :logoFileUrl="game.logoFile?.url"
          :gameCategory="game.gameCategory"
          :gamePlatform="game.gamePlatform"
          :title="game.title"
          :showPlatforms="props.showPlatforms"
          :showVideo="props.showVideos"
          :showSubTitle="props.showSubTitles"
          :upcomingGame="game.upcoming_game"
          :newGame="game.new_game"
          :showNewGame="props.showNewGame"
          :showUpcomingGame="props.showUpcomingGame"
          :to="
            props.routeName
              ? {
                  name: props.routeName,
                  params: {
                    gameTitle: game.title,
                    id: game.id,
                  },
                }
              : undefined
          "
        />
      </template>
    </div>
  </section>
</template>

<script lang="ts" setup>
import CrzTabControl from '@/components/common/ui/CrzTabControl.vue'
import CrzGameCard from '@/components/common/cards/CrzGameCard.vue'
import type { PropType, ComputedRef } from 'vue'
import type GameModel from '@/core/models/GameModel'
import { computed, ref } from 'vue'

/* PROPS */
const props = defineProps({
  games: {
    type: Array as PropType<GameModel[]>,
    required: true,
  },
  title: {
    type: String,
    default: null,
  },
  routeName: {
    type: String,
    default: null,
  },
  padding: {
    type: String,
    default: 'px-3 sm:px-7 xl:px-28',
  },
  showPlatforms: {
    type: Boolean,
    default: true,
  },
  showVideos: {
    type: Boolean,
    default: true,
  },
  showSubTitles: {
    type: Boolean,
    default: true,
  },
  showTab: {
    type: Boolean,
    default: true,
  },
  showUpcomingGame: {
    type: Boolean,
    default: true,
  },
  showNewGame: {
    type: Boolean,
    default: true,
  },
})

/* DATA */
const gameTabFilters = ['ALL', 'PC', 'CONSOLE', 'MOBILE']
const pcPlatformHints = ['windows', 'linux', 'ubuntu', 'steam', 'macos', 'microsoft store', 'apple', 'html5', 'html']
const consolePlatformHints = ['playstation', 'xbox', 'nintendo']
const mobilePlatformHints = ['android', 'ios']

/*REFS*/
const activeTab = ref(gameTabFilters[0])

/* METHODS */
const getPlatformNames = (game: any): string[] => {
  const platforms = game?.gamePlatform ?? game?.game_platform ?? []

  if (!Array.isArray(platforms)) {
    return []
  }

  return platforms
    .map((platform: any) =>
      String(platform?.name ?? '')
        .toLowerCase()
        .trim(),
    )
    .filter((name: string) => name.length > 0)
}

const matchPlatformHints = (platformNames: string[], hints: string[]): boolean => {
  return platformNames.some((platformName: string) => hints.some((hint: string) => platformName.includes(hint)))
}

/* COMPUTED */
const filteredGames: ComputedRef<GameModel[]> = computed(() => {
  if (!props.games) return []

  if (activeTab.value === 'PC') {
    return props.games.filter((game: any) => {
      if (typeof game?.isPC === 'boolean') return game.isPC

      return matchPlatformHints(getPlatformNames(game), pcPlatformHints)
    })
  } else if (activeTab.value === 'CONSOLE') {
    return props.games.filter((game: any) => {
      if (typeof game?.isConsole === 'boolean') return game.isConsole

      return matchPlatformHints(getPlatformNames(game), consolePlatformHints)
    })
  } else if (activeTab.value === 'MOBILE') {
    return props.games.filter((game: any) => {
      if (typeof game?.isMobile === 'boolean') return game.isMobile

      return matchPlatformHints(getPlatformNames(game), mobilePlatformHints)
    })
  }

  return props.games
})
</script>
