<template>
  <div class="mx-auto w-full max-w-5xl rounded bg-gray-800 p-6 font-sans text-blue-900 shadow-md">
    <!-- Bucket selection & info -->
    <div class="mb-6">
      <div class="mb-4 flex items-center justify-between">
        <div class="font-bold text-white opacity-80">Select a Bucket S3:</div>
        <div class="text-center font-bold text-white opacity-70">
          Visibility: <span class="text-yellow-400">{{ currentBucket?.visibility }}</span>
        </div>
      </div>
      <div class="flex items-center space-x-4">
        <SelectBucket
          :buckets="buckets"
          :selectedBucket="selectedBucket"
          @update:selectedBucket="updateBucket($event)"
        />
      </div>
      <div class="mt-4 flex items-center justify-between">
        <div class="font-bold text-white opacity-70">
          Created on:
          <span class="text-yellow-400">{{ formatDate(getCreationDate(currentBucket)) }}</span>
        </div>
        <div class="font-bold text-white opacity-70">
          Used Size:
          <span class="text-yellow-400">{{ formatSize(currentBucket?.totalSize || 0) }}</span> -
          <span class="text-yellow-400">{{ currentBucket?.totalObjects || 0 }} Objects</span> in Bucket
        </div>
      </div>
    </div>

    <!-- File Explorer Section -->
    <div class="rounded bg-white p-6 shadow-md">
      <!-- Navigation and Current Path in BucketS3 -->
      <div class="mb-5 flex items-center gap-2.5 border-b pb-2.5">
        <button
          @click="navigateBackward"
          :disabled="!canNavigateBackward"
          :class="
            canNavigateBackward ? 'cursor-pointer bg-yellow-400 hover:bg-yellow-500' : 'cursor-not-allowed bg-gray-300'
          "
          class="flex h-9 w-9 items-center justify-center rounded p-2.5 text-blue-900"
        >
          <CrzIcon name="chevron-left" mode="stroke" class="item-icon" />
        </button>
        <button
          @click="navigateForward"
          :disabled="!canNavigateForward"
          :class="
            canNavigateForward ? 'cursor-pointer bg-yellow-400 hover:bg-yellow-500' : 'cursor-not-allowed bg-gray-300'
          "
          class="flex h-9 w-9 items-center justify-center rounded p-2.5 text-blue-900"
        >
          <CrzIcon name="chevron-right" mode="stroke" class="item-icon" />
        </button>

        <!-- Curent path directory folder -->
        <span class="mx-2.5 flex-grow font-bold text-blue-900">
          <span v-for="(segment, index) in currentPathDisplay" :key="index">
            <span @click="jumpToSegment(index)" class="cursor-pointer hover:underline">
              {{ segment }}
            </span>
            <span v-if="index < currentPathDisplay.length - 1">/</span>
          </span>
        </span>

        <!-- Dropdown Upload -->
        <div class="group relative">
          <CrzIcon
            name="upload"
            mode="stroke"
            class="cursor-pointer text-yellow-400 hover:text-yellow-500"
            title="Upload file or folder"
          />
          <div
            class="absolute left-1/2 mt-2 w-48 -translate-x-1/2 transform rounded bg-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100"
          >
            <button @click="openFileInput" class="block w-full px-4 py-2 text-left hover:bg-gray-100">
              Upload File
            </button>
            <button @click="openFolderInput" class="block w-full px-4 py-2 text-left hover:bg-gray-100">
              Upload Folder
            </button>
          </div>
          <input type="file" ref="fileInput" style="display: none" @change="handleFileUpload" multiple />
          <input type="file" ref="folderInput" webkitdirectory style="display: none" @change="handleFolderUpload" />
        </div>
        <CrzIcon
          name="refresh"
          mode="stroke"
          class="cursor-pointer text-yellow-400 hover:text-yellow-500"
          title="Refresh files in bucket"
          @click="refreshFiles"
        />
        <CrzIcon
          name="clipboard"
          mode="stroke"
          class="cursor-pointer text-yellow-400 hover:text-yellow-500"
          @click="copyToClipboard(currentPath.join('/'))"
        />
      </div>

      <!-- Barre de recherche -->
      <div v-if="!isEmptyBucket" class="mb-4 mt-3 flex w-1/2 items-center rounded-md border">
        <span class="px-3">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            class="h-5 w-5 text-gray-400"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M21 21l-6-6m2-6a7 7 0 11-14 0 7 7 0 0114 0z"
            ></path>
          </svg>
        </span>
        <input
          v-model="searchQuery"
          class="w-full bg-transparent py-2 pl-2 pr-4 text-black placeholder-gray-400 outline-none"
          type="text"
          placeholder="Search for a file or folder..."
        />
      </div>

      <div style="position: relative">
        <!-- File List -->
        <!-- Show loader while fetching files -->
        <div v-if="isLoadingFiles" class="flex h-96 flex-col items-center justify-center space-y-4">
          <CrzSpinner />
          <p class="font-bold text-blue-900">Loading current files and folders...</p>
        </div>

        <!-- File List and other contents -->
        <ul
          v-show="!isLoadingFiles"
          ref="el"
          class="scrollable-list relative max-h-96 overflow-y-auto overflow-x-hidden"
        >
          <!-- Message for an empty bucket OR current path -->
          <p v-if="isEmptyBucket" class="mt-5 text-black opacity-70">
            No files or folders currently in the current path.
          </p>

          <!-- Column headers -->
          <li v-if="!isEmptyBucket" class="flex items-center justify-between bg-gray-200 p-2.5">
            <!-- Name column -->
            <div class="flex w-4/12 cursor-pointer items-center pl-4" @click="toggleSort('name')">
              <span v-if="sortedBy === 'name'">{{ sortDirection === 'asc' ? '▼' : '▲' }}</span>
              Name
            </div>

            <!-- Last Modified column -->
            <div class="w-4/12 cursor-pointer text-center" @click="toggleSort('lastModified')">
              <span v-if="sortedBy === 'lastModified'">{{ sortDirection === 'asc' ? '▼' : '▲' }}</span>
              Last Modified
            </div>

            <!-- Size column -->
            <div class="w-2/12 cursor-pointer text-center" @click="toggleSort('size')">
              <span v-if="sortedBy === 'size'">{{ sortDirection === 'asc' ? '▼' : '▲' }}</span>
              Size
            </div>

            <div class="no-select w-2/12 text-center">Actions</div>
          </li>

          <!-- Files/Folders list -->
          <li
            v-for="item in displayedItems"
            :key="item.Key"
            @click="handleItemClick(item)"
            :class="[
              { 'cursor-pointer': isFolder(item) },
              'flex items-center justify-between border-b border-gray-200 bg-gray-100 p-2.5 px-2 transition-transform duration-200 last:border-0 hover:bg-gray-200',
            ]"
          >
            <!-- Name -->
            <div class="flex w-4/12 items-center pl-4" :class="{ 'no-select': !isFolder(item) }">
              <CrzIcon :name="isFolder(item) ? 'folder' : 'file'" mode="stroke" class="item-icon mr-2 flex-shrink-0" />
              <span class="w-full truncate" :title="isFolder(item) ? getFolderName(item.Key) : getFileName(item.Key)">
                {{ isFolder(item) ? getFolderName(item.Key) : getFileName(item.Key) }}
              </span>
            </div>
            <!-- LastModified -->
            <div
              class="w-4/12 truncate text-center"
              :title="formatDate(getLastModified(item))"
              :class="{ 'no-select': !isFolder(item) }"
            >
              {{ formatDate(getLastModified(item)) }}
            </div>
            <!-- Size -->
            <div
              class="w-2/12 truncate text-center"
              :title="isFolder(item) ? '-' : formatSize(getSize(item) || 0)"
              :class="{ 'no-select': !isFolder(item) }"
            >
              {{ isFolder(item) ? '-' : formatSize(getSize(item) || 0) }}
            </div>
            <!-- Icon -->
            <div class="flex w-2/12 min-w-[150px] items-center justify-end space-x-2 pr-4">
              <CrzIcon
                name="clipboard"
                mode="stroke"
                @click.stop="copyToClipboard(item.Key)"
                class="preview-icon flex-shrink-0 cursor-pointer hover:text-blue-500"
              />
              <CrzIcon
                name="eye"
                mode="stroke"
                v-if="isKnownExtension(item)"
                @click.stop="previewFile(item)"
                class="preview-icon flex-shrink-0 cursor-pointer hover:text-blue-500"
              />
              <CrzIcon
                name="trash"
                mode="stroke"
                @click.stop="promptDelete(item)"
                class="trash-icon flex-shrink-0 cursor-pointer text-red-500 transition duration-300 hover:text-red-800"
              />
              <CrzIcon
                name="download"
                mode="stroke"
                @click.stop="downloadFile(item)"
                class="download-icon flex-shrink-0 cursor-pointer text-green-500 transition duration-300 hover:text-green-800"
              />
            </div>
          </li>
        </ul>

        <!-- Button go to last file/folder or go to one file/folder -->
        <div
          v-if="filteredItems.length >= 9"
          class="absolute right-0 top-1/2 mr-[-22px] flex -translate-y-1/2 transform flex-col items-center space-y-2"
        >
          <button
            @click="scrollToTop"
            class="flex h-9 w-9 cursor-pointer items-center justify-center rounded bg-yellow-400 p-2 text-blue-900 hover:bg-yellow-500"
          >
            <CrzIcon name="chevron-up" mode="stroke" class="item-icon" />
          </button>
          <button
            @click="scrollToBottom"
            class="flex h-9 w-9 cursor-pointer items-center justify-center rounded bg-yellow-400 p-2 text-blue-900 hover:bg-yellow-500"
          >
            <CrzIcon name="chevron-down" mode="stroke" class="item-icon" />
          </button>
        </div>
      </div>
    </div>

    <!-- Show modal for PREVIEW IMAGE/VIDEO files -->
    <div
      v-if="showModal"
      class="fixed left-0 top-0 z-[10000] flex h-full min-h-96 w-full min-w-96 items-center justify-center bg-black bg-opacity-70"
    >
      <div class="max-w-4/5 max-h-4/5 relative overflow-auto rounded bg-white p-5">
        <span
          @click="showModal = false"
          class="absolute right-2.5 top-2.5 cursor-pointer text-xl font-bold text-red-500"
          >×</span
        >
        <img v-if="isImagePreview" :src="previewURL" alt="Image Preview" class="preview-image" />
        <video v-if="isVideoPreview" controls autoplay :src="previewURL" class="preview-video"></video>
      </div>
    </div>

    <!-- Show modal for DELETE FILE confirmation -->
    <div
      v-if="showDeleteConfirmationModal"
      class="fixed left-0 top-0 z-50 flex h-full min-h-96 w-full min-w-96 items-center justify-center bg-black bg-opacity-70"
    >
      <div class="max-w-4/5 max-h-4/5 relative overflow-auto rounded bg-gray-800 p-5 text-white">
        <span
          @click="showDeleteConfirmationModal = false"
          class="absolute right-2.5 top-2.5 cursor-pointer text-xl font-bold text-red-500"
          >×</span
        >
        <p class="mb-4 text-xl">Do you really want to delete this file?</p>
        <div class="flex justify-center gap-4">
          <button @click="confirmDelete" class="rounded bg-yellow-400 px-4 py-2 text-blue-900 hover:bg-yellow-500">
            Confirmer
          </button>
          <button @click="cancelDelete" class="rounded bg-red-400 px-4 py-2 text-white hover:bg-red-500">
            Annuler
          </button>
        </div>
      </div>
    </div>

    <!-- Show modal PREVIEW files TEXT -->
    <div
      v-if="showModalPreviewText && isTextPreview"
      class="fixed left-0 top-0 z-[100] flex h-full w-full items-center justify-center bg-black bg-opacity-70"
    >
      <div class="relative h-4/5 w-4/5 rounded bg-white p-5">
        <button
          @click="closeModalPreviewFileText"
          class="absolute right-2.5 top-2.5 cursor-pointer text-xl font-bold text-red-500"
        >
          X
        </button>
        <div class="text-preview font-mono h-full overflow-auto whitespace-pre-wrap text-sm">
          {{ previewTextContent }}
        </div>
      </div>
    </div>

    <!-- Show modal - Loading Upload FILE / FOLDER -->
    <div v-if="isLoadingUpload" class="fixed inset-0 z-50 flex items-center justify-center">
      <div class="rounded-lg bg-white p-5 shadow-md">
        <!-- Centré verticalement et horizontalement -->
        <div class="mb-4 flex flex-col items-center justify-center">
          <!-- Texte avec animation -->
          <p class="mb-4 animate-pulse text-center text-xl text-blue-600">Uploading...</p>

          <!-- Spinner stylisé (vous pouvez remplacer par votre spinner personnalisé) -->
          <CrzSpinner />
        </div>

        <!-- Liste des fichiers et leur statut -->
        <div
          class="max-h-64 overflow-y-auto rounded bg-gray-100 p-2"
          style="box-shadow: inset 0 0 5px rgba(0, 0, 0, 0.2)"
        >
          <div
            v-for="fileStatus in uploadStatusList"
            :key="fileStatus.filename"
            class="px-3 py-2 transition hover:bg-gray-200"
          >
            <div class="text-blue-500"><strong>File:</strong> {{ fileStatus.filename }}</div>
            <div class="text-green-600"><strong>Bucket:</strong> {{ selectedBucket }}</div>
            <div class="text-purple-600"><strong>Progress:</strong> {{ fileStatus.percentage }}%</div>
            <div
              :class="{
                'text-green-500': fileStatus.status === 'successful',
                'text-red-500': fileStatus.status === 'failed',
              }"
            >
              {{ fileStatus.status }}
            </div>
            <div v-if="fileStatus.errorMessage" class="text-xs text-red-500">
              {{ fileStatus.errorMessage }}
            </div>
            <hr class="my-3" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, ref, computed, watch, nextTick } from 'vue'
import type { Ref, ComputedRef } from 'vue'
import CrzIcon from '@/components/common/ui/CrzIcon.vue'
import CrzSpinner from '@/components/common/ui/CrzSpinner.vue'
import { DateTime } from 'luxon'
import { notify } from '@/plugins/notyf'
import { useInfiniteScroll } from '@vueuse/core'
import SelectBucket from '@/components/inputs/CloudStorageS3/SelectBucket.vue'
import { useBucketStore } from '@/stores/bucket.store'
import BucketModel from '@/core/models/BucketModel'
import CookieService from '@/core/services/CookieService'

/* List files buckets */
interface Item {
  Key: string
  LastModified?: DateTime
  Size?: number
}
const items: Ref<Item[]> = ref([])

/* Buckets */
const buckets: Ref<BucketModel[]> = ref([])
const selectedBucket: Ref<string> = ref('')
const isEmptyBucket: Ref<boolean> = ref(false)
const currentBucket: ComputedRef<BucketModel | undefined> = computed((): BucketModel | undefined => {
  return buckets.value.find((bucket: BucketModel) => bucket.name === selectedBucket.value)
})

/* Navigation ExplorerFile */
const navigationHistory: Ref<string[][]> = ref([])
const navigationIndex: Ref<number> = ref(-1)
const canNavigateBackward: ComputedRef<boolean> = computed(() => navigationIndex.value > 0)
const canNavigateForward: ComputedRef<boolean> = computed(
  () => navigationIndex.value < navigationHistory.value.length - 1,
)

/* Path Current and Selected File */
const currentPath: Ref<string[]> = ref([])
const currentPathDisplay: ComputedRef<string[]> = computed(() => {
  return [selectedBucket.value, ...currentPath.value]
})

/* Modal PREVIEW image / video */
const showModal: Ref<boolean> = ref(false)
const showModalPreviewText: Ref<boolean> = ref(false)
const previewURL: Ref<string> = ref('')
const isImagePreview: Ref<boolean> = ref(false)
const isVideoPreview: Ref<boolean> = ref(false)

/* MODAL Delete files */
const showDeleteConfirmationModal: Ref<boolean> = ref(false)
const itemToDelete: Ref<Item | null> = ref(null)

/* MODAL Preview files Text */
const isTextPreview: Ref<boolean> = ref(false)
const previewTextContent: Ref<string> = ref<string>('')

/* Upload Files/Folder */
const fileInput: Ref<HTMLInputElement | null> = ref(null)
const folderInput: Ref<HTMLInputElement | null> = ref(null)

// Liste des extensions de fichiers que nous connaissons et pour lesquels nous voulons afficher l'icône "eye".
const knownExtensions: string[] = [
  'txt',
  'md',
  'json',
  'csv',
  'xml',
  'log',
  'yml',
  'yaml',
  'ini',
  'conf',
  'mp4',
  'webm',
  'jpg',
  'jpeg',
  'png',
  'gif',
  'webp',
  'svg',
  'c',
  'cpp',
  'html',
  'php',
  'h',
  'hpp',
  'js',
  'jsx',
  'ts',
  'tsx',
  'py',
  'rb',
  'go',
  'java',
  'rs',
  'sh',
  'bash',
  'zsh',
]

/* LOADER UPLOAD FILE/FOLD */
const isLoadingUpload: Ref<boolean> = ref(false)
const uploadStatusList: Ref<
  Array<{ filename: string; percentage: number; status: string; errorMessage?: string }>
> = ref([])

type UploadItem = {
  file: File
  relativePath: string
}

type UploadResult = {
  success: boolean
  statusCode?: number
  errorMessage?: string
}

const MAX_PARALLEL_UPLOADS: number = 2
const MAX_UPLOAD_RETRIES: number = 2
const RETRYABLE_STATUS_CODES: Set<number> = new Set([408, 425, 429, 500, 502, 503, 504])

/* SEARCH BAR */
const searchQuery: Ref<string> = ref('')

/* FILTERED ITEM LIST */
const currentDirectoryItems = computed(() => {
  const folderSet = new Set()
  const filteredItems: Item[] = []

  items.value.forEach((item) => {
    const parts = item.Key.split('/')
    const directoryPath = parts.slice(0, -1).join('/')

    // Si nous sommes dans le répertoire racine, ajoutons seulement les dossiers de premier niveau
    if (currentPath.value.length === 0) {
      if (parts.length > 1) {
        // il y a au moins un dossier
        folderSet.add(parts[0])
      }
    } else {
      // Ajouter des dossiers qui correspondent au chemin actuel et qui contiennent des sous-chemins
      if (directoryPath.startsWith(currentPath.value.join('/')) && parts.length > currentPath.value.length + 1) {
        const subPath = parts.slice(0, currentPath.value.length + 1).join('/')
        folderSet.add(subPath)
      }
    }

    // Ajouter l'item s'il correspond exactement au chemin actuel
    if (directoryPath === currentPath.value.join('/')) {
      filteredItems.push(item)
    }
  })

  const folders = [...folderSet].map((folder) => ({ Key: folder + '/' }))
  return [...folders, ...filteredItems]
})

const filteredItems: ComputedRef<Item[]> = computed(() => {
  if (!searchQuery.value) {
    return currentDirectoryItems.value
  }

  return currentDirectoryItems.value.filter((item: Item) =>
    item.Key.toLowerCase().includes(searchQuery.value.toLowerCase()),
  )
})
watch(filteredItems, (newVal) => {
  // Si filteredItems change, réinitialisez displayedItems
  displayedItems.value = newVal.slice(0, ITEMS_PER_PAGE)
})

/* SCROLL - DISPLAYED ITEMS LIST */
const ITEMS_PER_PAGE: number = 30
// Liste affichée basée sur les éléments filtrés
const displayedItems: Ref<Item[]> = ref(filteredItems.value.slice(0, ITEMS_PER_PAGE))
// Indicateur pour vérifier si tous les éléments ont été chargés
const allItemsLoaded: Ref<boolean> = ref(false)
const el = ref<HTMLElement | null>(null)
useInfiniteScroll(
  el,
  () => {
    if (displayedItems.value.length < filteredItems.value.length) {
      const start = displayedItems.value.length
      const end = start + ITEMS_PER_PAGE
      displayedItems.value = displayedItems.value.concat(filteredItems.value.slice(start, end))
    } else {
      allItemsLoaded.value = true
    }
  },
  { distance: 10 },
)
const scrollToBottomCalled: Ref<boolean> = ref(false)
const hasScrollbar: Ref<boolean> = ref(false)

/* Loader load files */
const isLoadingFiles: Ref<boolean> = ref(false)

/* TRIER via les column */
const sortedBy: Ref<string> = ref('name') // default sort by name
const sortDirection: Ref<'asc' | 'desc'> = ref('asc') // default direction

/* Lifecycle hooks */
onMounted(async (): Promise<void> => {
  await fetchBuckets()
  await fetchFiles() // fetch files for the initially selected bucket
  navigationHistory.value.push([]) // ajouter le répertoire racine à l'historique
  navigationIndex.value = 0
  checkForScrollbar()
})

watch(currentPath, () => {
  searchQuery.value = ''
})

/* Methods */
const checkForScrollbar = () => {
  if (el.value) {
    hasScrollbar.value = el.value.scrollHeight > el.value.clientHeight
  }
}

const getAuthorizationHeader = (): Record<string, string> => {
  const token: string | undefined = CookieService.getCookie('authToken')
  return token ? { Authorization: `Bearer ${token}` } : {}
}

const scrollToTop = () => {
  if (el.value) {
    el.value.scrollTop = 0
  }
}

const scrollToBottom = async (): Promise<void> => {
  // Si tous les éléments ne sont pas encore chargés, les charger
  if (!allItemsLoaded.value) {
    scrollToBottomCalled.value = false
    isLoadingFiles.value = true

    // Introduce a delay
    await new Promise((resolve) => setTimeout(resolve, 200))

    // Chargez tous les éléments sans respecter la pagination
    displayedItems.value = [...filteredItems.value]

    scrollToBottomCalled.value = true
    isLoadingFiles.value = false
  }

  // Que tous les éléments soient déjà chargés ou non, faites défiler jusqu'à la fin
  if (el.value) {
    el.value.scrollTop = el.value.scrollHeight
  }
}
watch(displayedItems, async (newVal: Item[], oldVal: Item[]) => {
  if (scrollToBottomCalled.value && newVal.length > oldVal.length) {
    await nextTick()
    if (el.value) {
      el.value.scrollTop = el.value.scrollHeight
    }
    scrollToBottomCalled.value = false // Réinitialisez l'indicateur
  }
})

// Créez une fonction pour mettre à jour displayedItems
const updateDisplayedItems = () => {
  displayedItems.value = filteredItems.value.slice(0, ITEMS_PER_PAGE)
}

// Appelez cette fonction chaque fois que items.value change
watch(items, () => {
  updateDisplayedItems()
})

const getLastModified = (item: Item): string => {
  if (isFolder(item)) return ''
  return item.LastModified as unknown as string
}

const getSize = (item: Item): number | undefined => {
  if (isFolder(item)) return undefined
  return item.Size
}

const getCreationDate = (bucket: BucketModel | undefined): string => {
  if (!bucket || !bucket.createdAt) return ''
  return bucket.createdAt as unknown as string
}

const sizeToBytes = (size: string): number => {
  const sizeValue: number = parseFloat(size)
  if (size.includes('Bytes')) {
    return sizeValue
  } else if (size.includes('KB')) {
    return sizeValue * 1024
  } else if (size.includes('MB')) {
    return sizeValue * 1024 * 1024
  } else if (size.includes('GB')) {
    return sizeValue * 1024 * 1024 * 1024
  } else if (size.includes('TB')) {
    return sizeValue * 1024 * 1024 * 1024 * 1024
  } else {
    return sizeValue // retourne la taille sans modification si l'unité est inconnue
  }
}

const sortItems = (items: Item[], sortBy: string, direction: 'asc' | 'desc') => {
  items.sort((a: Item, b: Item) => {
    let comparison = 0

    switch (sortBy) {
      case 'name':
        comparison = a.Key.localeCompare(b.Key)
        break

      case 'lastModified':
        if (a.LastModified && b.LastModified) {
          const aDate = DateTime.fromISO(a.LastModified.toString())
          const bDate = DateTime.fromISO(b.LastModified.toString())
          comparison = aDate.toMillis() - bDate.toMillis()
        }
        break

      case 'size': {
        const aSize = sizeToBytes(formatSize(a.Size || 0))
        const bSize = sizeToBytes(formatSize(b.Size || 0))
        comparison = aSize - bSize
        break
      }
    }

    return direction === 'asc' ? comparison : -comparison
  })
}

const toggleSort = (column: string) => {
  if (sortedBy.value === column) {
    sortDirection.value = sortDirection.value === 'asc' ? 'desc' : 'asc'
  } else {
    sortedBy.value = column
    sortDirection.value = 'asc'
  }

  sortItems(items.value, sortedBy.value, sortDirection.value)
}

const formatDate = (dateStr: string): string => {
  if (!dateStr) return ''

  const date = new Date(dateStr)
  date.setHours(date.getHours() + 2) // Heure FR
  return date.toLocaleString('fr-FR', { timeZone: 'GMT' })
}

const formatSize = (size: number): string => {
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB']

  if (size === 0) return '0 Byte'

  const i = parseInt(Math.floor(Math.log(size) / Math.log(1024)).toString())
  return Math.round(size / Math.pow(1024, i)) + ' ' + sizes[i]
}

const jumpToSegment = (index: number): void => {
  if (index === 0) {
    currentPath.value = []
    if (navigationHistory.value[navigationHistory.value.length - 1].length !== 0) {
      navigationHistory.value.push([])
      navigationIndex.value++
    }
  } else {
    currentPath.value = currentPath.value.slice(0, index)
    navigationHistory.value.push([...currentPath.value])
    navigationIndex.value++
  }
  fetchFiles(currentPath.value)
}

// Fonction pour vérifier si l'extension du fichier est dans notre liste d'extensions connues.
const isKnownExtension = (item: Item): boolean => {
  const extensionParts = item.Key.split('.')
  const extension = extensionParts.length > 0 ? extensionParts.pop()!.toLowerCase() : ''
  return knownExtensions.includes(extension)
}

const closeModalPreviewFileText = (): void => {
  showModalPreviewText.value = false
  isTextPreview.value = false
  previewTextContent.value = ''
}

const downloadFile = async (item: Item) => {
  try {
    const params = new URLSearchParams({
      pathFilename: item.Key,
      bucketName: selectedBucket.value,
    }).toString()

    const downloadUrl: string = `${import.meta.env.VITE_API_BASE_URL}/cloud-storage-s3/download?${params}`
    const token: string | undefined = CookieService.getCookie('authToken')
    const response = await fetch(downloadUrl, {
      method: 'GET',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    })

    if (!response.ok) {
      throw new Error(await response.text())
    }

    const blob: Blob = await response.blob()
    const objectUrl: string = URL.createObjectURL(blob)
    const fileName: string = isFolder(item)
      ? `${getFolderName(item.Key) || 'archive'}.zip`
      : getFileName(item.Key) || 'download'

    const link: HTMLAnchorElement = document.createElement('a')
    link.href = objectUrl
    link.download = fileName
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(objectUrl)
  } catch (error) {
    console.error('Failed to download file:', error)
    notify.error('Download failed')
  }
}

const confirmDelete = async (): Promise<void> => {
  if (itemToDelete.value) {
    try {
      const response = await fetch(import.meta.env.VITE_API_BASE_URL + '/cloud-storage-s3/delete', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthorizationHeader(),
        },
        body: JSON.stringify({
          bucketName: selectedBucket.value,
          pathFilename: itemToDelete.value.Key,
        }),
      })

      if (response.ok) {
        notify.success('File deleted successfully')
      } else {
        notify.error('Error deleted')
        console.error('Failed to delete file:', await response.text())
      }
    } catch (error) {
      console.error('Failed to delete file:', error)
    }

    // Update number objects
    const currentSelectedBucketName = selectedBucket.value
    await fetchBuckets()
    selectedBucket.value = currentSelectedBucketName

    // Update new files or folder
    refreshFiles()

    showDeleteConfirmationModal.value = false
    itemToDelete.value = null
  }
}

const promptDelete = (item: Item): void => {
  itemToDelete.value = item
  showDeleteConfirmationModal.value = true
}

const cancelDelete = (): void => {
  showDeleteConfirmationModal.value = false
  itemToDelete.value = null
}

/* STORES */
const bucketStore = useBucketStore()

const fetchBuckets = async (): Promise<void> => {
  await bucketStore.getAllBuckets()
  buckets.value = bucketStore.buckets
  selectedBucket.value = buckets.value[0]?.name || ''
}

const updateBucket = (bucketName: string): void => {
  selectedBucket.value = bucketName
  // Reset navigation history and current path when switching buckets
  navigationHistory.value = [[]]
  navigationIndex.value = 0
  currentPath.value = []
  fetchFiles()
}

const navigateBackward = (): void => {
  if (canNavigateBackward.value) {
    navigationIndex.value--
    currentPath.value = navigationHistory.value[navigationIndex.value]
    fetchFiles(currentPath.value)
  }
}

const navigateForward = (): void => {
  if (canNavigateForward.value) {
    navigationIndex.value++
    currentPath.value = navigationHistory.value[navigationIndex.value]
    fetchFiles(currentPath.value)
  }
}

const fetchFiles = async (prefix: string[] = []): Promise<void> => {
  allItemsLoaded.value = false
  isLoadingFiles.value = true

  try {
    const response = await fetch(import.meta.env.VITE_API_BASE_URL + '/cloud-storage-s3/list-files', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthorizationHeader(),
      },
      body: JSON.stringify({
        bucketName: selectedBucket.value,
        path: prefix.join('/'),
      }),
    })

    if (response.status === 404 || response.status === 500) {
      isEmptyBucket.value = true
      items.value = [] // Assurez-vous que la liste des éléments est vide
    } else if (response.ok) {
      isEmptyBucket.value = false
      const filesData = await response.json()
      items.value = filesData.map((file: Item) => {
        return {
          Key: file.Key,
          LastModified: file.LastModified,
          Size: file.Size,
        }
      })
    } else {
      console.error('Failed to fetch files:', await response.text())
    }
  } catch (error) {
    console.error('Failed to fetch files:', error)
  }

  sortItems(items.value, sortedBy.value, sortDirection.value)
  isLoadingFiles.value = false
}

const isFolder = (item: Item) => {
  if (!item || !item.Key) return false
  return item.Key.endsWith('/')
}

const handleItemClick = (item: Item): void => {
  if (isFolder(item)) {
    const folderName = getFolderName(item.Key)
    const newPath = [...currentPath.value, folderName]

    if (navigationIndex.value < navigationHistory.value.length - 1) {
      navigationHistory.value = navigationHistory.value.slice(0, navigationIndex.value + 1)
    }

    navigationHistory.value.push(newPath)
    navigationIndex.value++

    currentPath.value = newPath
    fetchFiles(currentPath.value)
  }
}

const getFolderName = (path: string) => {
  if (!path) return ''
  const parts = path.split('/')
  return parts[parts.length - 2]
}

const getFileName = (path: string) => {
  if (!path) return ''
  return path.split('/').pop()
}

const previewFile = (item: Item): void => {
  const imageExtensions: string[] = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg']
  const videoExtensions: string[] = ['mp4', 'webm']
  const textExtensions: string[] = [
    'txt',
    'md',
    'json',
    'csv',
    'xml',
    'log',
    'yml',
    'yaml',
    'ini',
    'conf',
    'c',
    'cpp',
    'html',
    'php',
    'h',
    'hpp',
    'js',
    'jsx',
    'ts',
    'tsx',
    'py',
    'rb',
    'go',
    'java',
    'rs',
    'sh',
    'bash',
    'zsh',
  ]

  const extension: string = (item.Key.split('.').pop() || '').toLowerCase()

  previewURL.value = `${import.meta.env.VITE_BUCKETS3_API_BASE_URL}/${selectedBucket.value}/${item.Key}`

  if (imageExtensions.includes(extension)) {
    isImagePreview.value = true
    isVideoPreview.value = false
    showModal.value = true
  } else if (videoExtensions.includes(extension)) {
    isImagePreview.value = false
    isVideoPreview.value = true
    showModal.value = true
  } else if (textExtensions.includes(extension)) {
    isImagePreview.value = false
    isVideoPreview.value = false
    isTextPreview.value = true
    showModalPreviewText.value = true

    // Fetch the text content and display in the modal
    fetch(previewURL.value)
      .then((response) => response.text())
      .then((textContent) => {
        previewTextContent.value = textContent
      })
  } else {
    window.open(previewURL.value, '_blank')
  }
}

const copyToClipboard = async (text: string): Promise<void> => {
  try {
    await navigator.clipboard.writeText(text)
    notify.success('Copied to clipboard')
  } catch (err) {
    console.error('Failed to copy text: ', err)
  }
}

const refreshFiles = async (): Promise<void> => {
  await fetchFiles(currentPath.value)
  notify.success('Refresh files bucket successful')
}

const openFileInput = (): void => {
  // Provoque l'ouverture de l'explorateur de fichiers
  if (fileInput.value !== null) fileInput.value.click()
}

const openFolderInput = (): void => {
  // Provoque l'ouverture de l'explorateur de dossier
  if (folderInput.value !== null) folderInput.value.click()
}

const normalizeUploadPath = (path: string): string => {
  return path.replace(/\\/g, '/').replace(/^\/+|\/+$/g, '')
}

const buildUploadFullPath = (relativePath: string): string => {
  const basePath: string = normalizeUploadPath(currentPath.value.join('/'))
  const normalizedRelativePath: string = normalizeUploadPath(relativePath)

  if (!basePath) {
    return normalizedRelativePath
  }

  return `${basePath}/${normalizedRelativePath}`
}

const getErrorMessageFromResponse = (statusCode: number, responseText: string): string => {
  const trimmedResponseText: string = responseText.trim()

  if (statusCode === 413) {
    return 'HTTP 413: file too large for the current upload limit'
  }

  if (statusCode === 401 || statusCode === 403) {
    return `HTTP ${statusCode}: unauthorized upload request`
  }

  if (!trimmedResponseText) {
    return `HTTP ${statusCode}`
  }

  try {
    const parsedResponse = JSON.parse(trimmedResponseText) as Record<string, unknown>
    const message: string | undefined =
      (typeof parsedResponse.message === 'string' && parsedResponse.message) ||
      (typeof parsedResponse.error === 'string' && parsedResponse.error) ||
      undefined

    if (message) {
      return `HTTP ${statusCode}: ${message}`
    }
  } catch {
    // Ignore JSON parsing errors and keep a sanitized plain text message.
  }

  const singleLineMessage: string = trimmedResponseText.replace(/\s+/g, ' ')
  const shortMessage: string = singleLineMessage.slice(0, 140)
  return `HTTP ${statusCode}: ${shortMessage}`
}

const waitBeforeRetry = (attempt: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, 350 * (attempt + 1)))
}

const uploadSingleFile = async (file: File, fullPathFilename: string): Promise<UploadResult> => {
  try {
    const individualFormData = new FormData()
    individualFormData.append('bucketName', selectedBucket.value)
    individualFormData.append('file', file)
    individualFormData.set('pathFilename', fullPathFilename)

    const response = await fetch(import.meta.env.VITE_API_BASE_URL + '/cloud-storage-s3/upload', {
      method: 'POST',
      headers: getAuthorizationHeader(),
      body: individualFormData,
    })

    if (response.ok) {
      return { success: true }
    }

    const responseText: string = await response.text()
    return {
      success: false,
      statusCode: response.status,
      errorMessage: getErrorMessageFromResponse(response.status, responseText),
    }
  } catch (error) {
    const errorMessage: string = error instanceof Error ? error.message : 'Unknown network error'
    return { success: false, errorMessage }
  }
}

const uploadSingleFileWithRetry = async (file: File, fullPathFilename: string): Promise<UploadResult> => {
  let lastResult: UploadResult = { success: false, errorMessage: 'Upload failed' }

  for (let attempt = 0; attempt <= MAX_UPLOAD_RETRIES; attempt++) {
    const result: UploadResult = await uploadSingleFile(file, fullPathFilename)
    lastResult = result

    if (result.success) {
      return result
    }

    const canRetry: boolean =
      attempt < MAX_UPLOAD_RETRIES &&
      (result.statusCode === undefined || RETRYABLE_STATUS_CODES.has(result.statusCode))

    if (!canRetry) {
      return result
    }

    await waitBeforeRetry(attempt)
  }

  return lastResult
}

const handleFileUpload = async (event: Event): Promise<void> => {
  const target = event.target as HTMLInputElement

  if (target.files) {
    const uploadItems: UploadItem[] = Array.from(target.files).map((file: File) => ({
      file: file,
      relativePath: file.name,
    }))
    await uploadFileOrFolderToServer(uploadItems)
    target.value = ''
  }
}

const handleFolderUpload = async (event: Event): Promise<void> => {
  const target = event.target as HTMLInputElement

  if (target.files) {
    const uploadItems: UploadItem[] = Array.from(target.files).map((file: File) => ({
      file: file,
      relativePath: file.webkitRelativePath || file.name,
    }))
    await uploadFileOrFolderToServer(uploadItems)
    target.value = '' // Réinitialiser le champ de fichier après l'envoi
  }
}

const uploadFileOrFolderToServer = async (uploadItems: UploadItem[]): Promise<void> => {
  if (uploadItems.length === 0) {
    return
  }

  isLoadingUpload.value = true
  uploadStatusList.value = []

  const uploadQueue: Array<{ file: File; fullPathFilename: string }> = uploadItems.map((uploadItem: UploadItem) => {
    return {
      file: uploadItem.file,
      fullPathFilename: buildUploadFullPath(uploadItem.relativePath),
    }
  })

  uploadQueue.forEach((uploadEntry) => {
    uploadStatusList.value.push({
      filename: uploadEntry.fullPathFilename,
      percentage: 0,
      status: 'uploading',
      errorMessage: '',
    })
  })

  const failedFiles: string[] = []
  const workersCount: number = Math.min(MAX_PARALLEL_UPLOADS, uploadQueue.length)
  const workers: Promise<void>[] = Array.from({ length: workersCount }, async (): Promise<void> => {
    while (uploadQueue.length > 0) {
      const uploadEntry = uploadQueue.shift()
      if (!uploadEntry) {
        return
      }

      const uploadResult: UploadResult = await uploadSingleFileWithRetry(uploadEntry.file, uploadEntry.fullPathFilename)
      if (uploadResult.success) {
        updateFileStatus(uploadEntry.fullPathFilename, 100, 'successful')
      } else {
        const errorMessage: string = uploadResult.errorMessage || 'Upload failed'
        updateFileStatus(uploadEntry.fullPathFilename, 100, 'failed', errorMessage)
        failedFiles.push(`${uploadEntry.fullPathFilename} (${errorMessage})`)
      }
    }
  })

  await Promise.all(workers)

  const currentSelectedBucketName: string = selectedBucket.value
  await fetchBuckets()
  selectedBucket.value = currentSelectedBucketName
  await refreshFiles()
  isLoadingUpload.value = false

  if (failedFiles.length > 0) {
    notify.error(`${failedFiles.length} file(s) failed to upload`)
    console.error('[CloudStorageS3] Upload failures:\n' + failedFiles.join('\n'))
  }

  uploadStatusList.value = []
}

function updateFileStatus(filename: string, percentage: number, status: string, errorMessage: string = '') {
  const index = uploadStatusList.value.findIndex((file) => file.filename === filename)
  if (index !== -1) {
    uploadStatusList.value[index] = {
      filename: filename,
      percentage: percentage,
      status: status,
      errorMessage: errorMessage,
    }
  }
}
</script>

<style lang="scss" scoped>
/* Scroll-bar / Firefox */
.scrollable-list {
  scrollbar-width: thin; /* "auto" ou "thin" */
  scrollbar-color: #2a2a2a #f1f1f1; /* couleur du pouce et couleur de la voie */
}

/* Scroll-bar / Chrome, Edge */
/* Style pour la barre de défilement */
.scrollable-list::-webkit-scrollbar {
  width: 10px; /* Largeur de la barre de défilement */
}

/* Style pour le bouton de défilement (le curseur que vous déplacez) */
.scrollable-list::-webkit-scrollbar-thumb {
  background-color: #2a2a2a; /* Couleur de fond */
  border-radius: 5px; /* Arrondir les coins */
  border: 2px solid #888888; /* Bordure autour de la barre de défilement */
}

/* Style pour la barre de défilement au survol */
.scrollable-list::-webkit-scrollbar-thumb:hover {
  background-color: #555555;
}

/* Style pour la voie de la barre de défilement (l'endroit où la barre de défilement se déplace) */
.scrollable-list::-webkit-scrollbar-track {
  background-color: #f1f1f1; /* Couleur de fond */
  border-radius: 5px; /* Arrondir les coins */
}

.selectable {
  cursor: pointer;
}

.no-select {
  user-select: none;
  cursor: default;
}

.preview-image,
.preview-video {
  max-width: 90vw; /* Limite la largeur à 90% de la largeur de la fenêtre d'affichage */
  max-height: 80vh; /* Limite la hauteur à 80% de la hauteur de la fenêtre d'affichage */
  object-fit: contain; /* Garantit que l'aspect ratio est préservé */
}
</style>
