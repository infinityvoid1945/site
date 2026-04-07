import { createI18n } from 'vue-i18n'
import zhCN from './zh-CN'
import en from './en'

const STORAGE_KEY = 'scls_locale'
const supportedLocales = ['zh-CN', 'en'] as const
export type SupportedLocale = (typeof supportedLocales)[number]

const resolveLocale = (): SupportedLocale => 'zh-CN'

const messages = {
  'zh-CN': zhCN,
  en,
}

const i18n = createI18n({
  legacy: false,
  locale: resolveLocale(),
  fallbackLocale: 'zh-CN',
  globalInjection: true,
  messages,
})

export const setLocale = (locale: SupportedLocale) => {
  i18n.global.locale.value = locale
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, locale)
  }
  if (typeof document !== 'undefined') {
    document.documentElement.lang = locale
  }
}

export const getLocale = () => i18n.global.locale.value as SupportedLocale

if (typeof document !== 'undefined') {
  document.documentElement.lang = getLocale()
}

export { supportedLocales }
export default i18n
