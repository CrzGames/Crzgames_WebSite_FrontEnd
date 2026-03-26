import BaseModel from '@/core/models/BaseModel'

export default class LanguageModel extends BaseModel {
  id: number
  name: string
  code: string

  constructor(language: LanguageModel) {
    super(language.created_at, language.updated_at)
    this.id = language.id
    this.name = language.name
    this.code = language.code
  }
}
