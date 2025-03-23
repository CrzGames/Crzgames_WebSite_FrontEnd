import axios, { AxiosResponse } from 'axios'
import BaseApiService from '@/core/services/BaseApiService'

/**
 * La réponse pour la conversion de devises
 * @type {object} ConversionResponse
 * @property {boolean} success - Indique si la requête API a réussi
 * @property {object} query - Les détails de la requête de conversion
 * @property {string} query.from - Le code de devise source (ex. "GBP")
 * @property {string} query.to - Le code de devise cible (ex. "JPY")
 * @property {number} query.amount - Le montant à convertir
 * @property {object} info - Informations supplémentaires sur la conversion
 * @property {number} info.timestamp - L'horodatage UNIX de la collecte des taux
 * @property {number} info.rate - Le taux de change utilisé pour la conversion
 * @property {boolean|string} historical - Indique si des taux historiques ont été utilisés (true ou "" selon l’API)
 * @property {string} date - La date de la conversion (format YYYY-MM-DD)
 * @property {number} result - Le montant converti
 */
type ConversionResponse = {
  success: boolean
  query: {
    from: string
    to: string
    amount: number
  }
  info: {
    timestamp: number
    rate: number
  }
  historical: boolean | string
  date: string
  result: number
}

/**
 * La response pour les codes de devises
 * @type {object} CurrencyCodeResponse
 * @property {boolean} success - Si la requête a réussi
 * @property {object} symbols - Les codes de devises, example : "AED": "United Arab Emirates Dirham"
 */
export type CurrencyCodeResponse = {
  success: boolean
  symbols: Record<string, string>
}

/**
 * La classe de service pour l'API des taux de change
 * @class ExchangeRatesAPIService
 * @extends BaseApiService
 */
export class ExchangeRatesAPIService extends BaseApiService {
  private static API_KEY: string = import.meta.env.VITE_EXCHANGERATE_API_KEY as string

  /**
   * Convertit une devise en une autre devise, pour un montant donné
   * Permet de savoir combien une devise vaut dans une autre devise
   * IMPORTANT: La route pour cette API demande un abonnement payant
   * @param {string} from - Le code de devise à convertir
   * @param {string} to - Le code de devise à convertir
   * @param {number} amount - Le montant à convertir
   */
  public static async convertCurrency(from: string, to: string, amount: number): Promise<number> {
    const apiUrl: string = `${import.meta.env.VITE_EXCHANGERATE_API_BASE_URL}/converts` as string

    try {
      const response: AxiosResponse<ConversionResponse> = await axios.get(apiUrl, {
        params: {
          access_key: this.API_KEY,
          from: from.toUpperCase(),
          to: to.toUpperCase(),
          amount: amount,
        },
      })

      if (!response.data.success) {
        throw new Error('API request failed')
      }

      return response.data.result
    } catch (error) {
      console.error('Error converting currency:', error)
      throw new Error('Failed to convert currency.')
    }
  }

  /**
   * Récupère les codes de devises disponibles
   * IMPORTANT: La route pour cette API est gratuite
   * @returns {CurrencyCodeResponse} Les codes de devises disponibles
   */
  public static async getAllCurrency(): Promise<CurrencyCodeResponse> {
    const apiUrl: string = `${import.meta.env.VITE_EXCHANGERATE_API_BASE_URL}/symbols` as string

    try {
      const response: AxiosResponse<CurrencyCodeResponse> = await axios.get(apiUrl, {
        params: {
          access_key: this.API_KEY,
        },
      })

      if (!response.data.success) {
        throw new Error('API request failed')
      }

      return response.data
    } catch (error) {
      console.error('Error getting currency codes:', error)
      throw new Error('Failed to get currency codes.')
    }
  }
}
