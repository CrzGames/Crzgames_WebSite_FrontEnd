export type SuccessResponse = {
  message: string
}

export default class BaseModel {
  created_at: string
  updated_at: string
  constructor(createdAt: string, updatedAt: string) {
    this.created_at = createdAt
    this.updated_at = updatedAt
  }
}
