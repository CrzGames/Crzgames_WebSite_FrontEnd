import axios, { AxiosResponse } from 'axios'
import BaseApiService from '@/core/services/BaseApiService'
import { DateTime } from 'luxon'

/**
 * La response pour la conversion de devises
 * @type {object} ConversionResponse
 * @property {number} result - Le montant converti
 * @property {boolean} historical - Si la conversion est historique
 * @property {string} date - La date de la conversion
 * @property {boolean} success - Si la conversion a réussi
 */
type ConversionResponse = {
  result: number
  historical?: boolean
  date: string
  success: boolean
}

/**
 * La response pour les codes de devises
 * @type {object} CurrencyCodeResponse
 * @property {boolean} success - Si la requête a réussi
 * @property {object} currency_codes - Les codes de devises
 */
export type CurrencyCodeResponse = {
  success: boolean
  currency_codes: Record<string, string>
}

/**
 * La classe de service pour l'API des taux de change
 * @class ExchangeRatesAPIService
 * @extends BaseApiService
 */
export class ExchangeRatesAPIService extends BaseApiService {
  private static API_KEY: string = import.meta.env.VITE_EXCHANGERATE_API_KEY as string

  /**
   * Convert an amount from one currency to another
   * @param {string} from - The currency code to convert from
   * @param {string} to - The currency code to convert to
   * @param {number} amount - The amount to convert
   */
  public static async convertCurrency(from: string, to: string, amount: number): Promise<number> {
    const apiUrl: string = `${import.meta.env.VITE_EXCHANGERATE_API_BASE_URL}/convert` as string

    try {
      const response: AxiosResponse<ConversionResponse> = await axios.get(apiUrl, {
        params: {
          access_key: this.API_KEY,
          from: from.toUpperCase(),
          to: to.toUpperCase(),
          amount: amount,
          date: DateTime.now().minus({ days: 1 }).toFormat('yyyy-MM-dd')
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

  public static async getAllCurrency(): Promise<CurrencyCodeResponse> {
    const apiUrl: string = `${import.meta.env.VITE_EXCHANGERATE_API_BASE_URL}/currency_codes` as string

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
