import BaseApiService from '@/core/services/BaseApiService'

export type MaintenanceWebSiteResponse = {
  is_maintenance: boolean
}

export class MaintenanceWebSiteService extends BaseApiService {
  public static async updateIsMaintenance(isMaintenance: boolean): Promise<void> {
    await this.put('/maintenance-websites/is-maintenance', { is_maintenance: isMaintenance })
  }

  public static async isMaintenance(): Promise<MaintenanceWebSiteResponse> {
    return await this.get('/maintenance-websites/is-maintenance')
  }
}
