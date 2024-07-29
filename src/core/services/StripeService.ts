import BaseApiService from '@/core/services/BaseApiService'

/**
 * PaymentIntentCommand is the command to create a payment intent
 * @type {object} - The object representing the command
 * @property {CartItem[]} cartItems.required - The cart items
 */
export type PaymentIntentCommand = {
  products_id: number
  quantity: number
  game_servers_id?: number | undefined | null
}

/**
 * PaymentIntentResponse is the response of the payment intent creation
 * @type {object} - The object representing the response
 * @property {string} clientSecret.required - The client secret
 */
export type PaymentIntentResponse = {
  clientSecret: string
}

/**
 * ProxyCheckIOResponse is the response of the proxy check IO
 * @type {object} - The object representing the response
 * @property {string} continent.required - The continent
 * @property {string} continentCode.required - The continent code
 * @property {string} country.required - The country
 * @property {string} isocode.required - The iso code
 * @property {string} region.required - The region
 * @property {string} city.required - The city
 * @property {object} currency.required - The currency
 * @property {string} currency.code.required - The currency code
 * @property {string} currency.name.required - The currency name
 * @property {string} currency.symbol.required - The currency symbol
 * @property {boolean} isProxyOrVPN.required - If it's a proxy or VPN
 * @property {string} ip_address.required - The ip address
 */
export type ProxyCheckIOResponse = {
  continent: string
  continentCode: string
  country: string
  isocode: string
  region: string
  city: string
  currency: {
    code: string
    name: string
    symbol: string
  }
  isProxyOrVPN: boolean
  ip_address: string
}

/**
 * StripeService class
 * @extends BaseApiService
 * @class StripeService
 */
export class StripeService extends BaseApiService {
  public static async createPaymentIntentStripe(command: PaymentIntentCommand[]): Promise<PaymentIntentResponse> {
    return await this.post('/stripe/create-payment-intent', command)
  }

  public static async checkProxyVPN(ipAddress: string): Promise<ProxyCheckIOResponse> {
    return await this.post('/proxy-check-io', { ip: ipAddress })
  }
}
