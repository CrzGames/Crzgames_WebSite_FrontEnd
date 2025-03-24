<template>
  <section class="z-5 relative mt-28 flex flex-col items-start bg-gray-900 px-3 py-40 text-white sm:px-7 xl:px-28">
    <div class="relative z-10 grid items-center gap-16 md:grid-cols-2 md:gap-8">
      <!-- Image du launcher CrzGames -->
      <img src="/images/launcher-home2.png" alt="launcher home view" />

      <!-- Texte de présentation du launcher + bouton pour accéder à la page de téléchargement du launcher -->
      <div class="grid w-full justify-center gap-6">
        <!-- Titre et description du launcher -->
        <div class="grid gap-3">
          <h2 class="text-center font-sans text-3xl font-bold uppercase sm:text-left md:text-4xl">
            Dive into adventure
          </h2>
          <p class="mb-4 font-serif text-base md:text-lg">All your CrzGames games in one place !</p>
        </div>

        <!-- Bouton pour accéder à la page de téléchargement du launcher -->
        <CrzButton size="lg" to="/download-launcher">
          <span class="flex items-center gap-2">
            <CrzIcon name="download" mode="stroke" :width="20" :height="20" />
            <span>Download Launcher</span>
          </span>
        </CrzButton>
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import CrzButton from '@/components/common/core/CrzButton.vue'
import CrzIcon from '@/components/common/ui/CrzIcon.vue'
</script>
