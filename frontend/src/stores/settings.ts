import { defineStore } from 'pinia'
import { fetchSettings } from '@/api/public'

export const useSettingsStore = defineStore('settings', {
  state: () => ({
    siteName: 'SCLS Sustainable Development Club',
    contactWechat: '',
    contactEmail: 'contact@scls.club',
    paymentInfo: '',
  }),
  actions: {
    async loadSettings() {
      const data = await fetchSettings()
      this.siteName = data.site_name || this.siteName
      this.contactWechat = data.contact_wechat || ''
      this.contactEmail = data.contact_email || this.contactEmail
      this.paymentInfo = data.payment_info || ''
    },
  },
})
