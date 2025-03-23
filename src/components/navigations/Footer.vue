<template>
  <footer class="z-5 relative w-full border-t border-zinc-500 bg-gray-800 px-4 py-10 sm:px-6 lg:px-8">
    <div class="mb-10 grid grid-cols-2 gap-6 md:grid-cols-4 lg:grid-cols-6">
      <!-- Le logo -->
      <div class="col-span-full hidden items-center lg:col-span-1 lg:grid">
        <CrzLogo large />
      </div>

      <!-- Les liens -->
      <div v-for="group in footerLinks" :key="group.title">
        <h4 class="font-serif text-sm font-semibold uppercase text-gray-100">{{ group.title }}</h4>
        <div class="mt-3 grid space-y-3 font-serif text-sm">
          <CrzLink v-for="link in group.links" :key="link.title" :externalLink="link.externalLink" :link="link.link">
            {{ link.title }}
          </CrzLink>
        </div>
      </div>
    </div>

    <!-- Le logo pour les mobiles -->
    <div class="mt-5 border-t border-gray-700 pt-5">
      <div class="sm:flex sm:items-center sm:justify-between">
        <div class="flex w-full flex-wrap items-end justify-center gap-4 sm:justify-between">
          <div class="mt-3">
            <CrzLogo class="lg:hidden" large />
          </div>
        </div>

        <!-- Le texte de fin qui contient le copyrigth -->
        <p class="mt-6 w-full text-center font-serif text-xs font-medium text-gray-300 sm:mt-3 sm:text-end sm:text-sm">
          © {{ currentYear }} CrzGames. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
</template>

<script lang="ts" setup>
import CrzLogo from '@/components/common/ui/CrzLogo.vue'
import { DateTime } from 'luxon'
import CrzLink from '@/components/common/core/CrzLink.vue'

/* TYPES */
/**
 * @type {object} FooterLink
 * @property {string} title - Le titre du groupe de liens
 * @property {object[]} links - Les liens du groupe
 * @property {boolean} links.externalLink - Si le lien est externe
 * @property {string} links.title - Le titre du lien
 * @property {string} links.link - Le lien
 */
type FooterLink = {
  title: string
  links: {
    externalLink: boolean
    title: string
    link: string
  }[]
}

/* DATA */
/**
 * L'année courante pour le footer pour le copyrigth
 * @type {number}
 */
const currentYear: number = DateTime.now().year

/**
 * Les liens du footer
 * @type {FooterLink[]}
 */
const footerLinks: FooterLink[] = [
  {
    title: 'Account',
    links: [
      { externalLink: false, title: 'Login', link: '/login' },
      { externalLink: false, title: 'Signup', link: '/signup' },
      { externalLink: false, title: 'Support', link: '/support' },
      { externalLink: false, title: 'Account Settings', link: '/account' },
      { externalLink: false, title: 'Payment Orders', link: '/payment-orders' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { externalLink: false, title: 'Terms of Service', link: '/terms-of-service' },
      { externalLink: false, title: 'Terms of Sales', link: '/terms-of-sales' },
    ],
  },
  {
    title: 'Explore',
    links: [
      { externalLink: false, title: 'News', link: '/news' },
      { externalLink: false, title: 'Shop', link: '/shop' },
    ],
  },
  {
    title: 'Contact',
    links: [{ externalLink: true, title: 'Contact us', link: 'mailto:support@crzgames.com' }],
  },
]
</script>
