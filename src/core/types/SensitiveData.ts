/**
 * C'est un type qui contient les données sensibles de l'application.
 * Pour stripe, on a besoin de la clé publique pour pouvoir afficher le formulaire de paiement.
 * @type {object} SensitiveData
 * @property {string} STRIPE_PUBLIC_KEY - La clé publique de stripe
 */
export type SensitiveData = {
  STRIPE_PUBLIC_KEY: string
}
