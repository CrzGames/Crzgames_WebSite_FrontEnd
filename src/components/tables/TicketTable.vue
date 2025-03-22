<template>
  <div
    v-if="props.showFilters"
    style="
      display: flex;
      justify-content: center;
      align-items: center;
      margin-top: 10px;
      background-color: #1e293b;
      border-radius: 8px;
    "
  >
    <div
      style="
        background-color: #0f172a;
        padding: 10px;
        border-radius: 8px;
        display: inline-flex;
        gap: 20px;
        align-items: center;
      "
    >
      <div>
        <label for="status-select" style="color: #c2c2c2; margin-right: 10px">Status:</label>
        <select
          id="status-select"
          v-model="selectedStatus"
          style="
            background-color: #1e2229;
            color: white;
            border: 1px solid #343b48;
            padding: 5px 10px;
            border-radius: 4px;
          "
        >
          <option value="">All Statuses</option>
          <option value="Open">Open</option>
          <option value="Pending">Pending</option>
          <option value="Closed">Closed</option>
        </select>
      </div>
      <div>
        <label for="sort-select" style="color: #c2c2c2; margin-right: 10px">Sort by:</label>
        <select
          id="sort-select"
          v-model="selectedSortOrder"
          style="
            background-color: #1e2229;
            color: white;
            border: 1px solid #343b48;
            padding: 5px 10px;
            border-radius: 4px;
          "
        >
          <option value="desc">Most Recent First</option>
          <option value="asc">Oldest First</option>
        </select>
      </div>
    </div>
  </div>

  <CrzTable
    :showSearchBar="props.showSearchBar"
    :load="props.load"
    :items="filteredTickets"
    :fields="dynamicFields"
    :searchTerms="searchTerms"
    @update:searchTerms="updateSearchTerms"
  >
    <template #id="{ item }">
      <CrzLink :link="{ name: ticketRoute, params: { id: item.id } }"> #{{ item.id }} </CrzLink>
    </template>

    <template #ticket_statuses_id="{ item }">
      <TicketStatusBadge
        v-if="ticketStore.ticketStatusById(item.ticket_statuses_id)"
        :status="ticketStore.ticketStatusById(item.ticket_statuses_id)?.name"
      />
    </template>

    <template #ticket_categories_id="{ item }">
      {{ ticketStore.ticketCategoryById(item.ticket_categories_id)?.name }}
    </template>

    <template #username="{ item }">
      {{ item.user.username }}
    </template>

    <template #email="{ item }">
      {{ item.user.email }}
    </template>
  </CrzTable>
</template>

<script lang="ts" setup>
import { onMounted, PropType, ref, Ref, watch } from 'vue'
import TicketModel from '@/core/models/TicketModel'
import TicketStatusBadge from '@/components/support/TicketStatusBadge.vue'
import { dateToStr } from '@/core/utils/dateUtils'
import { computed } from 'vue'
import CrzLink from '@/components/common/core/CrzLink.vue'
import CrzTable from '@/components/common/core/CrzTable.vue'
import { useRoute } from 'vue-router'
import type { RouteLocationNormalizedLoaded } from 'vue-router'
import type { ComputedRef } from 'vue'
import { useTicketStore } from '@/stores/ticket.store'

/* STORE */
const ticketStore: any = useTicketStore()

/* DATA */
/**
 * Récupère l'instance de la route
 * @type {RouteLocationNormalizedLoaded}
 */
const route: RouteLocationNormalizedLoaded = useRoute()

/**
 * Liste des champs à afficher dans le tableau
 * @type {Field[]}
 */
const baseFields: Field[] = [
  { key: 'id', label: 'Ticket Number' },
  { key: 'ticket_statuses_id', label: 'Status' },
  { key: 'ticket_categories_id', label: 'Category' },
  { key: 'username', label: 'Username' },
  { key: 'email', label: 'Email' },
  { key: 'created_at', label: 'Creation Date', formatValue: (value: string) => dateToStr(value) },
]

/**
 * Liste des champs dynamiques à afficher dans le tableau selon les props
 * @type {ComputedRef<Field[]>}
 */
const dynamicFields: ComputedRef<Field[]> = computed(() => {
  return baseFields.filter((field: Field): boolean => {
    if (field.key === 'username' && !props.showUsername) return false
    if (field.key === 'email' && !props.showEmail) return false
    return true
  })
})

/* TYPES */
/**
 * @type {object} Field
 * @property {string} key - Clé du champ
 * @property {string} label - Libellé du champ
 * @property {(value: any) => string} [formatValue] - Fonction de formatage de la valeur
 */
type Field = {
  key: string
  label: string
  formatValue?: (value: any) => string
}

/**
 * @type {object} TicketTableProps
 * @property {boolean} load - Indique si le tableau doit être chargé
 * @property {boolean} showFilters - Indique si les filtres doivent être affichés
 * @property {boolean} showSearchBar - Indique si la barre de recherche doit être affichée
 * @property {boolean} showUsername - Indique si le nom d'utilisateur doit être affiché
 * @property {boolean} showEmail - Indique si l'email doit être affiché
 */
type TicketTableProps = {
  load: boolean
  showFilters: boolean
  showSearchBar: boolean
  showUsername: boolean
  showEmail: boolean
}

/* PROPS */
const props: TicketTableProps = defineProps({
  load: {
    type: Boolean,
    default: false,
  },
  showFilters: {
    type: Boolean,
    default: true,
  },
  showSearchBar: {
    type: Boolean,
    default: true,
  },
  showUsername: {
    type: Boolean,
    default: true,
  },
  showEmail: {
    type: Boolean,
    default: true,
  },
})

/* REFS */
/**
 * Permet de stocker les termes de la recherche de l'utilisateur dans la barre de recherche
 * @type {Ref<string | undefined>}
 */
const searchTerms: Ref<string> = ref('')

/**
 * Permet de stocker les tickets récupérés
 * @type {Ref<TicketModel[] | undefined>}
 */
const tickets: Ref<TicketModel[] | undefined> = ref(undefined)

/**
 * Permet de stocker les tickets filtrés
 * @type {Ref<TicketModel[]>}
 */
const filteredTickets: Ref<TicketModel[]> = ref([])

/**
 * Permet de stocker le statut sélectionné par l'utilisateur concernant le statut du ticket
 * @type {Ref<string>}
 */
const selectedStatus: Ref<string> = ref('')

/**
 * Permet de stocker l'ordre de tri sélectionné par l'utilisateur
 * 'desc' pour les plus récents en premier, 'asc' pour les plus anciens en premier
 * @type {Ref<string>}
 */
const selectedSortOrder: Ref<string> = ref('desc')

/* COMPUTED REFS */
/**
 * Vérifie si l'utilisateur est sur la route /dashboard/support ou /support
 * @type {ComputedRef<'support-ticket' | 'dashboard/support-ticket'>}
 */
const ticketRoute: ComputedRef<'support-ticket' | 'dashboard/support-ticket'> = computed(() => {
  if (route.path === '/support') {
    return 'support-ticket'
  } else {
    return 'dashboard/support-ticket'
  }
})

/* HOOKS */
/**
 * Hook mounted
 * @returns {Promise<void>}
 */
onMounted(async (): Promise<void> => {
  /**
   * Récupére la liste des catégories des tickets et des statuts des tickets
   */
  await ticketStore.getTicketCategoriesAndStatuses()

  /**
   * Si l'utilisateur est sur la route /dashboard/support, on charge tous les tickets
   * Sinon, on charge uniquement les tickets de l'utilisateur connecté
   */
  if (ticketRoute.value === 'dashboard/support-ticket') {
    tickets.value = await ticketStore.fetchTickets()
  } else if (ticketRoute.value === 'support-ticket') {
    tickets.value = await ticketStore.fetchUserTicket()
  }

  /**
   * On filtre les tickets par email et username, seulement si l'utilisateur 
   * est sur la route /dashboard/support donc connecté en tant que support
   * Sinon, on affiche tous les tickets de l'utilisateur connecté pour ces propres tickets
   */
  if (ticketRoute.value === 'dashboard/support-ticket') {
    filterAndSortTickets()
  } else {
    if (!!tickets.value) {
      filteredTickets.value = tickets.value
    }
  }
})

/* METHODS */
/**
 * Met à jour les termes de recherche de l'utilisateur
 * @param {string} value - Valeur de la recherche
 * @returns {void}
 */
const updateSearchTerms: (value: string) => void = (value: string): void => {
  searchTerms.value = value
  filterAndSortTickets()
}

/**
 * Filtre et trie les tickets selon les termes de recherche, 
 * le statut sélectionné et l'ordre de tri sélectionné
 * @returns {void}
 */
const filterAndSortTickets: () => void = (): void => {
  if (!tickets.value) return

  let filteredTicketsTmp: TicketModel[] = tickets.value

  if (searchTerms.value) {
    const searchTermLower: string = searchTerms.value.toLowerCase()
    filteredTicketsTmp = filteredTicketsTmp.filter(
      (ticket: TicketModel) =>
        ticket.user.username.toLowerCase().includes(searchTermLower) ||
        ticket.user.email.toLowerCase().includes(searchTermLower),
    )
  }

  // Filtrage des tickets selon le statut sélectionné
  if (selectedStatus.value) {
    filteredTicketsTmp = filteredTicketsTmp.filter((ticket: TicketModel) => ticket?.status?.name === selectedStatus.value)
  }

  // Filtrage des tickets selon l'ordre de tri sélectionné
  filteredTicketsTmp.sort((a: TicketModel, b: TicketModel): number => {
    if (selectedSortOrder.value === 'desc') {
      // @ts-ignore
      return new Date(b.created_at) - new Date(a.created_at)
    } else {
      // @ts-ignore
      return new Date(a.created_at) - new Date(b.created_at)
    }
  })

  filteredTickets.value = filteredTicketsTmp
}

/* WATCHERS */
/**
 * Watcher sur le statut sélectionné et l'ordre de tri sélectionné
 * @returns {void}
 */
watch([selectedStatus, selectedSortOrder], filterAndSortTickets)
</script>
