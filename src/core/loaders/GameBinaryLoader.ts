import GameBinaryModel from '@/core/models/GameBinaryModel'
import GameBinaryService from '@/core/services/GameBinaryService'
import type { iCreateGameBinaryCommand, iUpdateGameBinaryCommand } from '@/core/services/GameBinaryService'

export default class GameBinaryLoader {
  static create(gameBinary: GameBinaryModel): GameBinaryModel {
    return new GameBinaryModel(gameBinary)
  }

  static async getById(id: number): Promise<GameBinaryModel> {
    const binary = await GameBinaryService.getById(id)
    return this.create(binary)
  }

  static async createBinary(binary: iCreateGameBinaryCommand): Promise<GameBinaryModel> {
    const createdBinary = await GameBinaryService.createBinary(binary)
    return this.create(createdBinary)
  }

  static async updateBinary(binaryId: number, binary: iUpdateGameBinaryCommand): Promise<void> {
    await GameBinaryService.updateBinary(binaryId, binary)
  }

  static async deleteBinary(id: number): Promise<void> {
    await GameBinaryService.deleteBinary(id)
  }
}
