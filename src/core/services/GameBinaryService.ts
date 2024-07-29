import BaseApiService from '@/core/services/BaseApiService'
import GameBinaryModel from '@/core/models/GameBinaryModel'

export interface iGameBinaryCommand {
  pathfilename: string
  bucketName: string
  platformId: number
}

export interface iCreateGameBinaryCommand {
  gameId: number
  binary: iGameBinaryCommand
}
export interface iUpdateGameBinaryCommand {
  gameId: number
  binary: iGameBinaryCommand
}

export default class GameBinaryService extends BaseApiService {
  static async getById(id: number): Promise<GameBinaryModel> {
    return await this.get(`/game-binary/${id}`)
  }

  static async createBinary(binaryCommand: iCreateGameBinaryCommand): Promise<GameBinaryModel> {
    return await this.post(`/game-binary`, binaryCommand)
  }

  static async updateBinary(binaryId: number, binaryCommand: iUpdateGameBinaryCommand): Promise<void> {
    await this.put(`/game-binary/${binaryId}`, binaryCommand)
  }

  static async deleteBinary(binaryId: number): Promise<void> {
    await this.delete(`/game-binary/${binaryId}`)
  }
}
