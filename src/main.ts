import { createApp } from 'vue'
import { createPinia } from 'pinia'
import i18n from '@/plugins/i18n'
import App from './App.vue'
import router from './router'

/* SCSS FILES */
import './assets/scss/tailwind.scss'
import './assets/scss/main.scss'

/* TOOLTIP */
import './assets/scss/modules/floating-vue.scss'
import { vTooltip } from 'floating-vue'

/*vee-validate*/
import { localize } from '@vee-validate/i18n'
import en from '@vee-validate/i18n/dist/locale/en.json'
import { configure, defineRule } from 'vee-validate'
import { required, email, confirmed, numeric, min } from '@vee-validate/rules'

// define global rules
defineRule('required', required)
defineRule('email', email)
defineRule('confirmed', confirmed)
defineRule('numeric', numeric)
defineRule('min', min)
defineRule('complex_password', (value: string) => {
  const passwordRegex: RegExp = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d\s])[A-Za-z\d\S]{8,}$/
  return (
    passwordRegex.test(value) ||
    'The password must have at least 8 characters, one number minimum, one uppercase letter minimum, and one special character minimum.'
  )
})

defineRule('price_format', (value: string) => {
  const priceRegex: RegExp = /^[0-9]+([.,][0-9]{1,2})?$/
  return priceRegex.test(value) || 'The price field must be a valid number with two decimal places maximum.'
})

localize({ en })

// Activate the locale
configure({
  generateMessage: localize('en', {
    names: {},
  }),
})

// Umami - Analytic users
if (import.meta.env.VITE_NODE_ENV === 'staging') {
  const script: HTMLScriptElement = document.createElement('script')
  script.src = 'https://umami.crzcommon.com/script.js'
  script.setAttribute('data-website-id', '1ce6bf45-2ee2-479d-adc4-637508d51d05')
  script.async = true
  document.body.appendChild(script)
} else if (import.meta.env.VITE_NODE_ENV === 'production') {
  const script: HTMLScriptElement = document.createElement('script')
  script.src = 'https://umami.crzcommon.com/script.js'
  script.setAttribute('data-website-id', 'df9e1e3d-2b1f-40fd-995a-10883ab520a8')
  script.async = true
  document.body.appendChild(script)
}

/*Directives*/
import clickOutSide from '@/directives/clickOutSide'

createApp(App)
  .use(router)
  .use(createPinia())
  .use(i18n)
  .directive('tooltip', vTooltip)
  .directive('clickOutSide', clickOutSide)
  .mount('#app')
