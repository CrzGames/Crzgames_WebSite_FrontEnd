<template>
  <div>
    <!-- Section des filtres (status et ordre de tri) -->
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
    <!-- End section des filtres -->

    <!-- Tableau des tickets -->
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

      <template #ticketStatusesId="{ item }">
        <TicketStatusBadge
          v-if="ticketStore.ticketStatusById(getTicketStatusId(item))"
          :status="ticketStore.ticketStatusById(getTicketStatusId(item))?.name"
        />
      </template>

      <template #ticketCategoriesId="{ item }">
        {{ ticketStore.ticketCategoryById(getTicketCategoryId(item))?.name }}
      </template>

      <template #username="{ item }">
        {{ item.user.username }}
      </template>

      <template #email="{ item }">
        {{ item.user.email }}
      </template>

      <template #createdAt="{ item }">
        {{ dateToStr(getTicketCreatedAt(item)) }}
      </template>
    </CrzTable>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, ref, Ref, watch } from 'vue'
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
  { key: 'ticketStatusesId', label: 'Status' },
  { key: 'ticketCategoriesId', label: 'Category' },
  { key: 'username', label: 'Username' },
  { key: 'email', label: 'Email' },
  { key: 'createdAt', label: 'Creation Date' },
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

  filterAndSortTickets()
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

const getTicketStatusId: (ticket: TicketModel) => number = (ticket: TicketModel): number => {
  const ticketWithCamelCase = ticket as TicketModel & { ticketStatusesId?: number }
  return ticketWithCamelCase.ticketStatusesId ?? ticket.ticket_statuses_id ?? 0
}

const getTicketCategoryId: (ticket: TicketModel) => number = (ticket: TicketModel): number => {
  const ticketWithCamelCase = ticket as TicketModel & { ticketCategoriesId?: number }
  return ticketWithCamelCase.ticketCategoriesId ?? ticket.ticket_categories_id ?? 0
}

const getTicketCreatedAt: (ticket: TicketModel) => string = (ticket: TicketModel): string => {
  const ticketWithCamelCase = ticket as TicketModel & { createdAt?: string }
  return ticketWithCamelCase.createdAt ?? ticket.created_at ?? ''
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
    filteredTicketsTmp = filteredTicketsTmp.filter((ticket: TicketModel): boolean => {
      const statusName: string = ticketStore.ticketStatusById(getTicketStatusId(ticket))?.name
      return statusName === selectedStatus.value
    })
  }

  // Filtrage des tickets selon l'ordre de tri sélectionné
  filteredTicketsTmp.sort((a: TicketModel, b: TicketModel): number => {
    const createdDateA: number = new Date(getTicketCreatedAt(a)).getTime()
    const createdDateB: number = new Date(getTicketCreatedAt(b)).getTime()

    if (selectedSortOrder.value === 'desc') {
      return createdDateB - createdDateA
    } else {
      return createdDateA - createdDateB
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
