import { defineStore } from 'pinia'
import GameChangeLogModel from '@/core/models/GameChangeLogModel'
import { useAppStore } from '@/stores/app.store'
import type { iGameChangeLogCommand, iUpdateGameChangeLogCommand } from '@/core/services/GameChangeLogService'
import { notify } from '@/plugins/notyf'
import GameChangeLogService from '@/core/services/GameChangeLogService'

export const useGameChangeLogStore = defineStore('gameChangeLog', {
  state: () => ({
    gameChangeLogs: [] as GameChangeLogModel[],
    gameChangeLog: {} as GameChangeLogModel,
  }),
  actions: {
    async fetchAllChangeLogs() {
      return await useAppStore().execWithPending(async () => {
        try {
          this.gameChangeLogs = await GameChangeLogService.getAll()
        } catch (error) {
          console.error('Erreur lors de la récupération des change logs', error)
        }
      })
    },
    async fetchChangeLogById(id: number): Promise<GameChangeLogModel | null> {
      await useAppStore().execWithPending(async () => {
        try {
          this.gameChangeLog = await GameChangeLogService.getById(id)
        } catch (error) {
          console.error('Erreur lors de la récupération du change log', error)
        }
      })
      return this.gameChangeLog
    },
    async fetchChangeLogsByGameId(gameId: number): Promise<void> {
      try {
        this.gameChangeLogs = await GameChangeLogService.getByGameId(gameId)
      } catch (error) {
        console.error('Erreur lors de la récupération des change logs pour le jeu', error)
      }
    },
    async fetchChangeLogsByGameTitle(gameTitle: string): Promise<void> {
      return await useAppStore().execWithPending(async () => {
        this.gameChangeLogs = await GameChangeLogService.getByGameTitle(gameTitle)
      })
    },
    async createChangeLog(changeLog: iGameChangeLogCommand): Promise<void> {
      try {
        await useAppStore().execWithPending(async () => {
          const newChangeLog: GameChangeLogModel = await GameChangeLogService.createChangeLog(changeLog)
          this.gameChangeLogs.push(newChangeLog)
        })
      } catch (error) {
        console.error("Erreur lors de la création d'un change log", error)
      }
    },
    async updateChangeLog(id: number, changeLog: iUpdateGameChangeLogCommand): Promise<void> {
      try {
        await useAppStore().execWithPending(async () => {
          await GameChangeLogService.updateChangeLog(id, changeLog)
          const index: number = this.gameChangeLogs.findIndex((item): boolean => item.id === id)
          if (index !== -1) {
            Object.assign(this.gameChangeLogs[index], changeLog)
          }
        })
      } catch (error) {
        console.error("Erreur lors de la mise à jour d'un change log", error)
      }
    },
    async deleteChangeLog(id: number): Promise<void> {
      try {
        await GameChangeLogService.deleteChangeLog(id)
        const index: number = this.gameChangeLogs.findIndex((item): boolean => item.id === id)
        if (index !== -1) {
          this.gameChangeLogs.splice(index, 1)
        }
        notify.success('The change log has been deleted')
      } catch (error) {
        console.error("Erreur lors de la suppression d'un change log", error)
      }
    },
  },
})
