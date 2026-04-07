declare global {
  interface Window {
    translate?: {
      execute?: () => void
      changeLanguage?: (lang: string) => void
      listener?: { start?: () => void }
      ignore?: { class?: { push?: (value: string) => void } }
      language?: {
        setLocal?: (lang: string) => void
        translateLanguagesRange?: string[]
        setDefaultTo?: (lang: string) => void
      }
      selectLanguageTag?: { show?: boolean; languages?: string; documentId?: string }
      service?: { use?: (name: string) => void }
    }
    __translateExecuted?: boolean
    __translateBootstrap?: () => void
    __translateRetryCount?: number
    __translateObserver?: MutationObserver
  }
}

const getSavedLanguage = (): string | null => {
  const match = document.cookie?.match(/(?:^|;\s*)translate_lang=([^;]+)/)
  if (match?.[1]) return decodeURIComponent(match[1])
  try {
    return localStorage.getItem('translate_lang')
  } catch {
    return null
  }
}

export const runTranslate = () => {
  if (typeof window === 'undefined' || !window.translate) return
  if (window.__translateExecuted) return
  try {
    window.translate.service?.use?.('client.edge')
    window.translate.language?.setLocal?.('chinese_simplified')
    const saved = getSavedLanguage()
    if (saved) {
      window.translate.language?.setDefaultTo?.(saved)
    }
    if (window.translate.selectLanguageTag) {
      window.translate.selectLanguageTag.show = false
      window.translate.selectLanguageTag.languages = ''
      window.translate.selectLanguageTag.documentId = 'translate-floating'
    }
    window.translate.ignore?.class?.push?.('notranslate')
    window.translate.listener?.start?.()
    window.translate.execute?.()
    window.__translateExecuted = true
  } catch {
    // 仅避免翻译脚本异常阻断页面渲染
  }
}

export const changeLanguage = (lang: 'zh-CN' | 'en') => {
  if (typeof window === 'undefined') return
  if (!window.translate) return
  if (!window.__translateExecuted) {
    runTranslate()
  }
  if (window.translate.changeLanguage) {
    window.translate.changeLanguage(lang)
    return
  }
}

export const requestLanguageChange = (lang: string) => {
  if (typeof window === 'undefined') return
  document.cookie = `translate_lang=${encodeURIComponent(lang)};path=/;max-age=31536000`
  try {
    localStorage.setItem('translate_lang', lang)
  } catch {}

  let attempts = 0
  const tryChange = () => {
    attempts += 1
    const t = window.translate as any

    if (!t) {
      if (attempts <= 50) {
        window.setTimeout(tryChange, 200)
      }
      return
    }

    if (!window.__translateExecuted) {
      runTranslate()
      window.setTimeout(tryChange, 150)
      return
    }

    // 尝试多种方式切换语言
    if (typeof t.changeLanguage === 'function') {
      t.changeLanguage(lang)
      return
    }

    // 备用方案1: 设置 to 并执行
    if (t.to !== undefined) {
      t.to = lang
      if (t.storage?.set) {
        t.storage.set('to', lang)
      }
    }

    // 备用方案2: language.setDefaultTo
    if (t.language?.setDefaultTo) {
      t.language.setDefaultTo(lang)
    }

    // 重新执行翻译
    if (typeof t.execute === 'function') {
      t.execute()
    }
  }

  window.setTimeout(tryChange, 0)
}

export const bootstrapTranslate = () => {
  if (typeof window === 'undefined') return
  if (!window.translate) {
    const count = window.__translateRetryCount ?? 0
    if (count < 60) {
      window.__translateRetryCount = count + 1
      window.setTimeout(() => {
        bootstrapTranslate()
      }, 300)
    }
    return
  }
  runTranslate()
  if (!window.__translateExecuted) {
    const count = window.__translateRetryCount ?? 0
    if (count < 60) {
      window.__translateRetryCount = count + 1
      window.setTimeout(() => {
        bootstrapTranslate()
      }, 300)
    }
  }
}

if (typeof window !== 'undefined') {
  window.__translateBootstrap = bootstrapTranslate
}
