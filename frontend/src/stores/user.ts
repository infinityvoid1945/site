import { defineStore } from 'pinia'
import { fetchUserProfile } from '@/api/user'
import type { UserProfile } from '@/types/models'
import { getUserToken, setUserToken, clearUserToken } from '@/utils/auth'
import i18n from '@/i18n'

export const useUserStore = defineStore('user', {
  state: () => ({
    token: getUserToken() || '',
    profile: null as UserProfile | null,
  }),
  getters: {
    isLoggedIn: (state) => Boolean(state.token),
    displayName: (state) =>
      state.profile?.displayName || state.profile?.username || i18n.global.t('common.user'),
  },
  actions: {
    setToken(token: string) {
      this.token = token
      setUserToken(token)
    },
    clearToken() {
      this.token = ''
      this.profile = null
      clearUserToken()
    },
    async loadProfile() {
      if (!this.token) return
      try {
        this.profile = await fetchUserProfile()
      } catch (error) {
        this.clearToken()
      }
    },
  },
})
