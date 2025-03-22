<template>
  <div class="relative z-20">
    <!-- Titre de la page -->
    <h1 class="mx-4 mb-12 mt-24 text-center text-4xl font-bold text-white">CrzGames Launcher Download</h1>

    <!-- Section de téléchargement du launcher -->
    <div class="flex justify-center">
      <div class="w-[80%] sm:max-w-[700px]">
        <!-- La dernière version du launcher -->
        <p class="text-2xl font-bold leading-7 text-white mb-8">Latest release: {{ latestVersionLauncher }}</p>

        <!-- Section Windows -->
        <div class="mb-12">
          <div class="flex items-center gap-4 mb-6">
            <h2 class="text-3xl font-semibold text-white">Windows</h2>
            <div class="flex-1 h-1 bg-yellow-500"></div>
          </div>
          <DownloadLauncher
            v-for="(download, index) in downloads.filter(d => d.icon === 'windows')"
            :key="download.title"
            :icon="download.icon"
            :title="download.title"
            :subtitle="download.subtitle"
            :nameFile="download.nameFile"
            :typeFile="download.typeFile"
            :is-first-in-section="index === 0"
          />
        </div>

        <!-- Section macOS -->
        <div class="mb-12">
          <div class="flex items-center gap-4 mb-6">
            <h2 class="text-3xl font-semibold text-white">macOS</h2>
            <div class="flex-1 h-1 bg-yellow-500"></div>
          </div>
          <DownloadLauncher
            v-for="(download, index) in downloads.filter(d => d.icon === 'apple')"
            :key="download.title"
            :icon="download.icon"
            :title="download.title"
            :subtitle="download.subtitle"
            :nameFile="download.nameFile"
            :typeFile="download.typeFile"
            :is-first-in-section="index === 0"
          />
        </div>

        <!-- Section Linux -->
        <div class="mb-12">
          <div class="flex items-center gap-4 mb-6">
            <h2 class="text-3xl font-semibold text-white">Linux</h2>
            <div class="flex-1 h-1 bg-yellow-500"></div>
          </div>
          <DownloadLauncher
            v-for="(download, index) in downloads.filter(d => d.icon === 'linux')"
            :key="download.title"
            :icon="download.icon"
            :title="download.title"
            :subtitle="download.subtitle"
            :nameFile="download.nameFile"
            :typeFile="download.typeFile"
            :is-first-in-section="index === 0"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import DownloadLauncher from '../../components/download/DownloadSystemLauncher.vue'
import { setMeta } from '@/plugins/crz-seo'
import { onMounted, ref } from 'vue'
import type { Ref } from 'vue'

/* SEO */
setMeta({
  title: 'Download CrzGames Launcher',
})

/* REFS */
/**
 * Cela contient la dernière version du launcher CrzGames
 * @type {Ref<string>}
 */
const latestVersionLauncher: Ref<string> = ref('')

/**
 * Download configurations
 * @type {object} DownloadConfig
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
 * La liste des téléchargements des différents systèmes d'exploitation
 * pour le launcher CrzGames
 * @type {DownloadConfig[]}
 */
const downloads: DownloadConfig[] = [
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
    subtitle: '(Windows 10 (1709+), October 2017 or later)',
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
    icon: 'linux',
    title: 'Linux x86_64 (Debian/Ubuntu)',
    subtitle: '(Debian 8+, Ubuntu 12.04+, Mint 13+, glibc 2.17+, kernel 3.2+)',
    typeFile: ['.deb'],
    nameFile: 'CrzGamesSetup_x86_64',
  },
  {
    icon: 'linux',
    title: 'Linux x86_64 (Fedora/RHEL)',
    subtitle: '(Fedora 20+, RHEL/CentOS 7+, Rocky/AlmaLinux 8+, openSUSE 13.1+, glibc 2.17+, kernel 3.2+)',
    typeFile: ['.rpm'],
    nameFile: 'CrzGamesSetup_x86_64',
  },
  {
    icon: 'linux',
    title: 'Linux x86_64 (Universal)',
    subtitle: '(Any distro, glibc 2.17+, kernel 3.2+)',
    typeFile: ['.AppImage'],
    nameFile: 'CrzGamesSetup_x86_64',
  },
  {
    icon: 'linux',
    title: 'Linux arm64 (Debian/Ubuntu)',
    subtitle: '(Debian 8+, Ubuntu 12.04+, Mint 13+, glibc 2.17+, kernel 4.1+)',
    typeFile: ['.deb'],
    nameFile: 'CrzGamesSetup_arm64',
  },
  {
    icon: 'linux',
    title: 'Linux arm64 (Fedora/RHEL)',
    subtitle: '(Fedora 20+, RHEL/CentOS 7+, Rocky/AlmaLinux 8+, openSUSE 13.1+, glibc 2.17+, kernel 4.1+)',
    typeFile: ['.rpm'],
    nameFile: 'CrzGamesSetup_arm64',
  },
  {
    icon: 'linux',
    title: 'Linux arm64 (Universal)',
    subtitle: '(Any distro, glibc 2.17+, kernel 4.1+)',
    typeFile: ['.AppImage'],
    nameFile: 'CrzGamesSetup_arm64',
  },
]

/* HOOKS - CYCLE */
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
