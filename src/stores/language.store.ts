import { defineStore } from 'pinia'
import type LanguageModel from '@/core/models/LanguageModel'
import { useAppStore } from '@/stores/app.store'
import LanguageService from '@/core/services/LanguageService'

export const useLanguageStore = defineStore('languageStore', {
  state: () => ({
    _languages: [] as LanguageModel[],
  }),
  actions: {
    setLanguages(languages: LanguageModel[]) {
      this._languages = languages
    },

    async getAllLanguages(): Promise<LanguageModel[]> {
      return await useAppStore().execWithPending(async () => {
        const languages: LanguageModel[] = await LanguageService.getAllLanguages()
        this.setLanguages(languages)
        return languages
      })
    },
  },
})
