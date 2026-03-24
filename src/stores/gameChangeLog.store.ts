import { defineStore } from 'pinia'
import GameChangeLogModel from '@/core/models/GameChangeLogModel'
import { useAppStore } from '@/stores/app.store'
import type { iGameChangeLogCommand, iUpdateGameChangeLogCommand } from '@/core/services/GameChangeLogService'
import { notify } from '@/plugins/notyf'
import GameChangeLogService from '@/core/services/GameChangeLogService'

type tGameChangeLogApiShape = GameChangeLogModel & {
  gamesId?: number
  releaseDate?: string
  createdAt?: string
  updatedAt?: string
}

const normalizeGameChangeLog = (gameChangeLog: GameChangeLogModel): GameChangeLogModel => {
  const normalizedGameChangeLog: tGameChangeLogApiShape = gameChangeLog as tGameChangeLogApiShape

  return {
    ...normalizedGameChangeLog,
    games_id: normalizedGameChangeLog.games_id ?? normalizedGameChangeLog.gamesId ?? 0,
    release_date: normalizedGameChangeLog.release_date ?? normalizedGameChangeLog.releaseDate ?? '',
    created_at: normalizedGameChangeLog.created_at ?? normalizedGameChangeLog.createdAt ?? '',
    updated_at: normalizedGameChangeLog.updated_at ?? normalizedGameChangeLog.updatedAt ?? '',
  } as GameChangeLogModel
}

export const useGameChangeLogStore = defineStore('gameChangeLog', {
  state: () => ({
    gameChangeLogs: [] as GameChangeLogModel[],
    gameChangeLog: {} as GameChangeLogModel,
  }),
  actions: {
    async fetchAllChangeLogs() {
      return await useAppStore().execWithPending(async () => {
        try {
          const gameChangeLogs: GameChangeLogModel[] = await GameChangeLogService.getAll()
          this.gameChangeLogs = gameChangeLogs.map(normalizeGameChangeLog)
        } catch (error) {
          console.error('Erreur lors de la récupération des change logs', error)
        }
      })
    },
    async fetchChangeLogById(id: number): Promise<GameChangeLogModel | null> {
      await useAppStore().execWithPending(async () => {
        try {
          const gameChangeLog: GameChangeLogModel = await GameChangeLogService.getById(id)
          this.gameChangeLog = normalizeGameChangeLog(gameChangeLog)
        } catch (error) {
          console.error('Erreur lors de la récupération du change log', error)
        }
      })
      return this.gameChangeLog
    },
    async fetchChangeLogsByGameId(gameId: number): Promise<void> {
      try {
        const gameChangeLogs: GameChangeLogModel[] = await GameChangeLogService.getByGameId(gameId)
        this.gameChangeLogs = gameChangeLogs.map(normalizeGameChangeLog)
      } catch (error) {
        console.error('Erreur lors de la récupération des change logs pour le jeu', error)
      }
    },
    async fetchChangeLogsByGameTitle(gameTitle: string): Promise<void> {
      return await useAppStore().execWithPending(async () => {
        const gameChangeLogs: GameChangeLogModel[] = await GameChangeLogService.getByGameTitle(gameTitle)
        this.gameChangeLogs = gameChangeLogs.map(normalizeGameChangeLog)
      })
    },
    async createChangeLog(changeLog: iGameChangeLogCommand): Promise<void> {
      try {
        await useAppStore().execWithPending(async () => {
          const newChangeLog: GameChangeLogModel = await GameChangeLogService.createChangeLog(changeLog)
          this.gameChangeLogs.push(normalizeGameChangeLog(newChangeLog))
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
        throw error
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
