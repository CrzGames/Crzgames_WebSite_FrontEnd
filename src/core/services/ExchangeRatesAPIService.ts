import axios, { AxiosResponse } from 'axios'
import BaseApiService from '@/core/services/BaseApiService'

type ConversionResponse = {
  result: number
  historical?: boolean
  date: string
  success: boolean
}

export type CurrencyCodeResponse = {
  success: boolean
  currency_codes: Record<string, string>
}

export class ExchangeRatesAPIService extends BaseApiService {
  /**
   * Convert an amount from one currency to another
   * @param {string} from - The currency code to convert from
   * @param {string} to - The currency code to convert to
   * @param {number} amount - The amount to convert
   */
  public static async convertCurrency(from: string, to: string, amount: number): Promise<number> {
    const apiKey: string = import.meta.env.VITE_EXCHANGERATE_API_KEY as string
    const apiUrl: string = `${import.meta.env.VITE_EXCHANGERATE_API_BASE_URL}/convert` as string

    try {
      const response: AxiosResponse<ConversionResponse> = await axios.get(apiUrl, {
        params: {
          access_key: apiKey,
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

  public static async getAllCurrency(): Promise<CurrencyCodeResponse> {
    const apiKey: string = import.meta.env.VITE_EXCHANGERATE_API_KEY as string
    const apiUrl: string = `${import.meta.env.VITE_EXCHANGERATE_API_BASE_URL}/currency_codes` as string

    try {
      const response: AxiosResponse<CurrencyCodeResponse> = await axios.get(apiUrl, {
        params: {
          access_key: apiKey,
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
