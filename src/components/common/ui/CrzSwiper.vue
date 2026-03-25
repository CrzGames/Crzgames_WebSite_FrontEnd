<template>
  <swiper
    class="swiper"
    v-if="gameCarouselStore.carousels.length > 0"
    :navigation="hasSingleSlide ? false : navigation"
    :pagination="hasSingleSlide ? false : pagination"
    :autoplay="hasSingleSlide ? false : autoplay"
    :speed="500"
    :spaceBetween="spaceBetween"
    :modules="modules"
    :slidesPerView="slidesPerView"
    :centeredSlides="true"
    :simulateTouch="false"
    :initialSlide="1"
    @slideChange="handleSlideChange"
    @swiper="initializeSwiper"
  >
    <swiper-slide
      v-for="(carousel, index) in displayedCarousels"
      :key="index"
      class="flex h-[480px] flex-col justify-center md:h-[720px]"
      @mouseover="handleMouseover($event)"
      @mouseleave="handleMouseleave"
      @click="onClickSlide(index, $event)"
      style="cursor: pointer"
      :style="carousel.id === -1 ? { 'background-color': '#2C3E50' } : {}"
    >
      <img
        v-if="carousel.imageFile && carousel.id !== -1"
        :src="carousel.imageFile.url"
        @dragstart.prevent
        class="absolute h-full max-h-full w-full max-w-full object-cover"
        :alt="(carousel.title ?? 'home-slide-image') + index"
      />
      <div data-swiper-parallax="-360" class="flex items-center text-center md:pl-28 md:text-left">
        <div class="flex max-w-3xl flex-col items-center px-3 md:block md:px-0">
          <h1
            v-if="carousel.title"
            data-swiper-parallax="-150"
            class="mb-6 font-serif text-4xl font-semibold leading-tight drop-shadow-2xl md:text-6xl"
          >
            {{ carousel.title }}
          </h1>
          <p
            v-if="carousel.content"
            data-swiper-parallax="-300"
            class="mb-8 text-lg font-semibold text-gray-200 drop-shadow-2xl md:text-2xl"
          >
            {{ carousel.content }}
          </p>
          <CrzButton
            v-if="carousel.button_content"
            size="2xl"
            class="mb-8 w-fit md:mb-0 md:mt-3"
            data-swiper-parallax="-450"
            :external-link="carousel.button_url || undefined"
          >
            {{ carousel.button_content }}
          </CrzButton>
        </div>
      </div>
    </swiper-slide>
  </swiper>
</template>

<script lang="ts" setup>
import type { AutoplayOptions, NavigationOptions, PaginationOptions, SwiperModule } from 'swiper/types'
import { Swiper as SwiperClass } from 'swiper/types'
import { Swiper, SwiperSlide } from 'swiper/vue'
import CrzButton from '@/components/common/core/CrzButton.vue'
import { useGameCarouselStore } from '@/stores/gameCarouselStore'
import type { ComputedRef, Ref } from 'vue'
import { computed, onMounted, onUnmounted, ref } from 'vue'
import GameCarouselModel from '@/core/models/GameCarouselModel'
import FileModel from '@/core/models/FileModel'
import BucketModel from '@/core/models/BucketModel'
import { DateTime } from 'luxon'

// import required modules
import { Autoplay, Navigation, Pagination } from 'swiper/modules'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'

// import Swiper core and required modules
const modules: SwiperModule[] = [Pagination, Navigation, Autoplay]

/* REFS */
const slidesPerView: Ref<number> = ref(1.2)

/* STORE */
const gameCarouselStore = useGameCarouselStore()

/* COMPUTED */
// Calcul du tableau modifié pour les carousels
const displayedCarousels: ComputedRef<GameCarouselModel[] | undefined> = computed(() => {
  const carousels: GameCarouselModel[] = gameCarouselStore.carousels

  if (carousels.length === 1) {
    // Si un seul slide actif, ajoutez deux slides fictifs (un avant et un après le slide actif)
    return [fakeSlide, ...carousels, fakeSlide]
  } else if (carousels.length >= 2) {
    // Si deux slides actifs (ou plus), ajoutez le dernier slide au début et le premier à la fin
    return [carousels[carousels.length - 1], ...carousels, carousels[0]]
  }

  return undefined
})

const hasSingleSlide: ComputedRef<boolean> = computed(() => gameCarouselStore.carousels.length === 1)

/* VARS */
let mySwiper2: SwiperClass | null = null
let spaceBetween: number = 20

// Swiper options
const pagination: PaginationOptions = {
  enabled: true,
  clickable: true,
  bulletClass: 'swiper-pagination-bullet',
  bulletActiveClass: 'swiper-pagination-bullet-active',
}

const autoplay: AutoplayOptions = {
  delay: 5000,
  disableOnInteraction: false,
  pauseOnMouseEnter: true,
}

const navigation: NavigationOptions = {
  enabled: true,
}

const fakeSlide: GameCarouselModel = {
  id: -1,
  title: '',
  content: null,
  button_url: '',
  button_content: '',
  image_files_id: -1,
  logo_files_id: -1,
  imageFile: {
    id: -1,
    pathfilename: '',
    url: '',
    bucket_id: -1,
    bucket: {
      name: '',
      createdAt: DateTime.now(),
      updatedAt: DateTime.now(),
      totalObjects: 0,
      totalSize: 0,
      access: [],
    } as BucketModel,
  } as FileModel,
  logoFile: {
    id: -1,
    pathfilename: '',
    url: '',
    bucket_id: -1,
    bucket: {
      name: '',
      createdAt: DateTime.now(),
      updatedAt: DateTime.now(),
      totalObjects: 0,
      totalSize: 0,
      access: [],
    } as BucketModel,
  } as FileModel,
  created_at: '',
  updated_at: '',
}

/* HOOKS */
// Adjust slidesPerView based on window width
onMounted(async (): Promise<void> => {
  await gameCarouselStore.getAllCarousels()

  window.addEventListener('resize', handleResize)
  window.addEventListener('load', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  window.removeEventListener('load', handleResize)
})

/* METHODS */
const handleResize = (): void => {
  // Adjust slidesPerView based on window width
  const width: number = window.innerWidth

  if (width > 1600) {
    slidesPerView.value = 1.5
    spaceBetween = 20
  } else if (width > 1025) {
    slidesPerView.value = 1.2
    spaceBetween = 20
  } else if (width > 720) {
    slidesPerView.value = 1.1
    spaceBetween = 10
  } else {
    slidesPerView.value = 1
  }

  updateArrowsPosition()
}

const initializeSwiper = (swiper: SwiperClass): void => {
  mySwiper2 = swiper

  // Pour le bug de l'api si moins de 4 slide dans le Carousel alors on trik en ajouitant deux slide fictif donc on les enleve de la pagination
  const paginationElement: HTMLElement | null = document.querySelector('.swiper-pagination') as HTMLElement | null
  if (paginationElement) {
    paginationElement.classList.add('hidden-bullets')
  }

  // Ajoutez les écouteurs d'événements pour les boutons de navigation
  const swiperButtonPrev: HTMLElement | null = document.querySelector('.swiper-button-prev') as HTMLElement | null
  const swiperButtonNext: HTMLElement | null = document.querySelector('.swiper-button-next') as HTMLElement | null

  swiperButtonPrev?.addEventListener('click', handlePrevClick)
  swiperButtonNext?.addEventListener('click', handleNextClick)

  setTimeout(handleResize, 150)
}

const handlePrevClick = (event: Event): void => {
  if (mySwiper2) {
    if (mySwiper2.realIndex === 0) {
      mySwiper2.slideTo(gameCarouselStore.carousels.length, 600)
    }
  }
}

const handleNextClick = (event: Event): void => {
  if (mySwiper2) {
    if (mySwiper2.realIndex === gameCarouselStore.carousels.length + 1) {
      mySwiper2.slideTo(1, 600)
    }
  }
}

const onClickSlide = (clickedIndex: number, event: MouseEvent): void => {
  if (mySwiper2) {
    // Si le slide cliqué est le slide actif (au centre)
    if (clickedIndex === mySwiper2.realIndex) {
      window.location.href = gameCarouselStore.carousels[clickedIndex].button_url
    } else if (window.innerWidth < 1025) {
      return
    }
    // Gestion des slides fictifs
    else if (clickedIndex === 0) {
      mySwiper2.slideTo(gameCarouselStore.carousels.length, 600, false)
    } else if (clickedIndex === mySwiper2.slides.length - 1) {
      mySwiper2.slideTo(1, 600, false)
    }
    // Si le slide cliqué n'est pas le slide actif
    else {
      const slideWidth: number = mySwiper2.width
      const clickPosition: number = event.clientX

      // Si le clic est sur la moitié droite du slide
      if (clickPosition > slideWidth / 2) {
        mySwiper2.slideNext(600)
      }
      // Si le clic est sur la moitié gauche du slide
      else {
        mySwiper2.slidePrev(600)
      }
    }
  }
}

const updateArrowsPosition = (): void => {
  const swiperContainer: HTMLElement | null = document.querySelector('.swiper') as HTMLElement | null
  const swiperButtonPrev: HTMLElement | null = document.querySelector('.swiper-button-prev') as HTMLElement | null
  const swiperButtonNext: HTMLElement | null = document.querySelector('.swiper-button-next') as HTMLElement | null

  if (swiperContainer && swiperButtonPrev && swiperButtonNext) {
    const swiperSlide: HTMLElement | null = swiperContainer.querySelector('.swiper-slide') as HTMLElement | null

    if (swiperSlide) {
      const slideWidth: number = swiperSlide.offsetWidth
      const slideSpace: number = (swiperContainer.offsetWidth - slideWidth) / (2 * slidesPerView.value)

      // Soustraire la moitié de la largeur du bouton de la position calculée pour le centrer exactement entre deux slides
      swiperButtonPrev.style.left = `${slideSpace - swiperButtonPrev.offsetWidth / 2}px`
      swiperButtonNext.style.right = `${slideSpace - swiperButtonNext.offsetWidth / 2}px`
    }
  }
}

// Cette méthode remet l'opacité de tous les slides à 0.5
const resetAllSlidesOpacity = (): void => {
  const slides: NodeListOf<HTMLElement> | null = document.querySelectorAll(
    '.swiper-slide',
  ) as NodeListOf<HTMLElement> | null

  if (slides) {
    slides.forEach((slide: HTMLElement): void => {
      slide.style.opacity = '0.5'
    })
  }
}

// Met à jour l'opacité lors d'un changement de slide
const handleSlideChange = (): void => {
  if (mySwiper2) {
    resetAllSlidesOpacity()

    // Pour autoplay pour éviter de voir les slider fake
    if (mySwiper2.realIndex === 1 || mySwiper2.realIndex === mySwiper2.slides.length - 2) {
      mySwiper2.autoplay.stop()
    }

    // Use requestAnimationFrame to ensure style changes are applied on the next repaint
    requestAnimationFrame((): void => {
      const activeSlide: HTMLElement | null = document.querySelector('.swiper-slide-active') as HTMLElement | null
      if (activeSlide) {
        activeSlide.style.opacity = '1'
      }
    })
  }
}

const resetAllSlidesTransformations = (): void => {
  const slides: NodeListOf<HTMLElement> | null = document.querySelectorAll(
    '.swiper-slide',
  ) as NodeListOf<HTMLElement> | null

  if (slides) {
    slides.forEach((slide: HTMLElement): void => {
      slide.style.transform = 'translateX(0)'
    })
  }
}

// Gère l'opacité lors de la survol d'une slide
const handleMouseover = (event: MouseEvent): void => {
  if (gameCarouselStore.carousels.length <= 1 || window.innerWidth < 1025) return

  resetAllSlidesOpacity()

  const slide: HTMLElement = event.currentTarget as HTMLElement
  slide.style.opacity = '1'
  slide.style.transition = 'opacity 0.3s ease, transform 0.3s ease'

  // Si c'est le slide actif, nous ne faisons rien de plus
  if (slide.classList.contains('swiper-slide-active')) {
    resetAllSlidesTransformations() // On réinitialise la transformation des autres slides
    return
  }

  const mouseX = event.clientX
  const slideRect = slide.getBoundingClientRect()
  const slideCenter = slideRect.left + slideRect.width / 2

  const transformValue = mouseX < slideCenter ? 'translateX(-20px)' : 'translateX(20px)'

  // Décaler toutes les diapositives en fonction de la position de la souris
  const allSlides: NodeListOf<HTMLElement> | null = document.querySelectorAll(
    '.swiper-slide',
  ) as NodeListOf<HTMLElement> | null
  if (allSlides) {
    allSlides.forEach((eachSlide: HTMLElement): void => {
      eachSlide.style.transform = transformValue
    })
  }

  maintainActiveSlideOpacity()
}

// Réinitialise l'opacité lors du départ de la souris
const handleMouseleave = (): void => {
  resetAllSlidesOpacity()
  resetAllSlidesTransformations()
  maintainActiveSlideOpacity()
}

// Ensure that the active slide maintains an opacity of 1
const maintainActiveSlideOpacity = (): void => {
  const activeSlide: HTMLElement | null = document.querySelector('.swiper-slide-active') as HTMLElement | null

  if (activeSlide) {
    activeSlide.style.opacity = '1'
  }
}
</script>

<style lang="scss">
.swiper-horizontal > .swiper-pagination-bullets .swiper-pagination-bullet,
.swiper-pagination-horizontal.swiper-pagination-bullets .swiper-pagination-bullet {
  margin: 12px 8px;
}
.swiper-pagination .swiper-pagination-bullet {
  opacity: 1;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  height: 12px;
  max-width: 100px;
  outline: none;
  padding: 0;
  transition: background 0.3s;
  width: 100%;
  background: #8697aa;
}

.swiper-pagination .swiper-pagination-bullet.swiper-pagination-bullet-active {
  background: #fff;
}

.swiper-button-prev,
.swiper-button-next {
  height: 56px;
  width: 56px;
  background: #e0a100;
  text-align: center;
  border-radius: 100%;
  color: #fff;
  &::after {
    display: flex;
    align-items: center;
    justify-content: center;
  }
  svg {
    display: none !important;
  }
  &:hover {
    background: #f59e0b;
  }
  &:active {
    transform: translateY(0.25rem);
  }
}

.swiper-button-prev,
.swiper-button-next {
  height: 56px;
  width: 56px;
  background: #e0a100;
  text-align: center;
  border-radius: 100%;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 10;
  color: #fff;
  &::after {
    display: flex;
    align-items: center;
    justify-content: center;
  }
  svg {
    display: none !important;
  }
  &:hover {
    background: #f59e0b;
  }
  &:active {
    transform: translateY(calc(-50% + 0.25rem));
  }
}

.swiper-button-prev::after,
.swiper-button-next::after {
  content: '' !important;
  width: 32px;
  height: 32px;
  background-position: center;
  background-repeat: no-repeat;
  background-size: 32px 32px;
}

.swiper-button-prev::after {
  background-image: url('/images/arrow-left.svg');
}

.swiper-button-next::after {
  background-image: url('/images/arrow-right.svg');
}

@media (max-width: 767px) {
  .swiper-pagination .swiper-pagination-bullet {
    height: 8px;
    width: 52px;
    border-radius: 2px;
  }
  .swiper-button-prev,
  .swiper-button-next {
    display: none;
  }
}

.swiper-slide {
  transition:
    transform 0.5s,
    opacity 0.5s;
  opacity: 0.5;
}

.swiper-slide-active,
.swiper-slide-hover-left,
.swiper-slide-hover-right {
  opacity: 1;
}

.swiper-pagination-bullet {
  &:hover,
  &-active {
    background: #fff;
  }
}

.hidden-bullets .swiper-pagination-bullet:nth-child(1),
.hidden-bullets .swiper-pagination-bullet:nth-last-child(1) {
  display: none;
}

@media (min-width: 1600px) {
  .swiper-button-prev {
    left: calc(15%) !important;
  }

  .swiper-button-next {
    right: calc(15%) !important;
  }
}

@media (max-width: 1024px) {
  .swiper-button-prev,
  .swiper-button-next {
    display: none;
  }
}
</style>
