<template>
  <div class="relative z-20">
    <h1 class="mx-4 mb-12 mt-24 text-center text-4xl font-bold text-white">CrzGames Launcher Download</h1>
    <div class="flex justify-center">
      <div class="w-[80%] sm:max-w-[700px]">
        <p class="text-2xl font-bold leading-7 text-white">Latest release : {{ latestVersionLauncher }}</p>
        <br />
        <DownloadLauncher
          v-for="download in downloads"
          :key="download.title"
          :icon="download.icon"
          :title="download.title"
          :subtitle="download.subtitle"
          :nameFile="download.nameFile"
          :typeFile="download.typeFile"
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import DownloadLauncher from '../../components/download/DownloadSystemLauncher.vue'
import { setMeta } from '@/plugins/crz-seo'
import { onMounted, ref } from 'vue'
import type { Ref } from 'vue'

/**
 * Set meta tags
 */
setMeta({
  title: 'Download CrzGames Launcher',
})

/* REFS */
const latestVersionLauncher: Ref<string> = ref('')

/**
 * Download configurations
 * @type {object}
 * @property {string} icon - Icon name
 * @property {string} title - Download title
 * @property {string} subtitle - Download subtitle
 * @property {string} url - Download URL
 * @property {string} typeFile - Download type file
 */
type DownloadConfig = {
  icon: string
  title: string
  subtitle: string
  nameFile: string
  typeFile: string[]
}

/**
 * List of download configurations
 * @type {DownloadConfig[]}
 */
const downloads: DownloadConfig[] = [
  {
    icon: 'windows',
    title: 'Windows x86',
    subtitle: '(Windows 7+)',
    typeFile: ['.msi', '.exe'],
    nameFile: 'CrzGamesSetup_x86',
  },
  {
    icon: 'windows',
    title: 'Windows x64',
    subtitle: '(Windows 7+)',
    typeFile: ['.msi', '.exe'],
    nameFile: 'CrzGamesSetup_x64',
  },
  {
    icon: 'windows',
    title: 'Windows arm64',
    subtitle: '(Windows 10+)',
    typeFile: ['.msi', '.exe'],
    nameFile: 'CrzGamesSetup_arm64',
  },
  {
    icon: 'apple',
    title: 'macOS Intel x86_64',
    subtitle: '(macOS 11.0+, Lion+)',
    typeFile: ['.dmg', '.app'],
    nameFile: 'CrzGamesSetup_x86_64',
  },
  {
    icon: 'apple',
    title: 'macOS Apple Silicon arm64',
    subtitle: '(macOS 11.0+, Big Sur+)',
    typeFile: ['.dmg', '.app'],
    nameFile: 'CrzGamesSetup_arm64',
  },
  {
    icon: 'apple',
    title: 'macOS Universal x86_64/arm64',
    subtitle: '(macOS 11.0+, Lion+/Big Sur+)',
    typeFile: ['.dmg', '.app'],
    nameFile: 'CrzGamesSetup_universal',
  },
  {
    icon: 'ubuntu',
    title: 'Linux x86_64',
    subtitle: '(Ubuntu LTS 22.04+, Debian 11+)',
    typeFile: ['.AppImage', '.deb', '.rpm'],
    nameFile: 'CrzGamesSetup_x86_64',
  },
]

/**
 * On mounted hook
 * @returns {Promise<void>}
 */
onMounted(async (): Promise<void> => {
  await fetchLatestVersionLauncher()
})

/* METHODS */
/**
 * Fetch latest version launcher
 * @returns {Promise<void>}
 */
const fetchLatestVersionLauncher: () => Promise<void> = async (): Promise<void> => {
  const urlAPI: string = import.meta.env.VITE_API_BASE_URL + '/launcher/updater-manifest/no/no/no'
  const response: Response = await fetch(urlAPI)
  const data: any = await response.json()

  if (!data.version) {
    return
  }
  latestVersionLauncher.value = data.version
}
</script>
