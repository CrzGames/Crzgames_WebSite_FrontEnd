import BaseApiService from '@/core/services/BaseApiService'
import GameServerModel from '@/core/models/GameServerModel'

export type GameServerCommand = {
  name: string
  region: string
}

export class GameServerService extends BaseApiService {
  public static async getAllGameServers(): Promise<GameServerModel[]> {
    return await this.get('/game-servers')
  }

  public static async createGameServer(gameServer: GameServerCommand): Promise<GameServerModel> {
    return await this.post('/game-servers', gameServer)
  }
}
