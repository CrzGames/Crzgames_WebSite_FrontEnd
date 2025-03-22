import { defineStore } from 'pinia'
import GameBinaryModel from '@/core/models/GameBinaryModel'
import { useAppStore } from '@/stores/app.store'
import { notify } from '@/plugins/notyf'
import type { iCreateGameBinaryCommand, iUpdateGameBinaryCommand } from '@/core/services/GameBinaryService'
import GameBinaryService from '@/core/services/GameBinaryService'

export const useGameBinaryStore = defineStore('gameBinary', {
  state: () => ({
    gameBinary: {} as GameBinaryModel,
  }),
  actions: {
    async fetchBinaryById(id: number): Promise<GameBinaryModel | null> {
      await useAppStore().execWithPending(async () => {
        try {
          this.gameBinary = await GameBinaryService.getById(id)
        } catch (error) {
          console.error('Erreur lors de la récupération du binary', error)
        }
      })
      return this.gameBinary
    },

    async createBinary(binary: iCreateGameBinaryCommand): Promise<void> {
      await useAppStore().execWithPending(async () => {
        try {
          await GameBinaryService.createBinary(binary)
          notify.success('The game binary has been created')
        } catch (error) {
          notify.error('The game binary has not been created')
          console.error('Erreur lors de la création du binary', error)
        }
      })
    },

    async updateBinary(binaryId: number, binary: iUpdateGameBinaryCommand): Promise<void> {
      await useAppStore().execWithPending(async () => {
        try {
          await GameBinaryService.updateBinary(binaryId, binary)
          notify.success('The game binary has been updated')
        } catch (error) {
          notify.error('The game binary has not been updated')
          console.error('Erreur lors de la modification du binary', error)
        }
      })
    },

    async deleteBinary(id: number): Promise<void> {
      try {
        await GameBinaryService.deleteBinary(id)
        notify.success('The game binary has been deleted')
      } catch (error) {
        console.error('Erreur lors de la suppression du binary', error)
      }
    },
  },
})
