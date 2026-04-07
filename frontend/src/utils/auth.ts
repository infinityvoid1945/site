const ADMIN_TOKEN_KEY = 'scls_admin_token'
const USER_TOKEN_KEY = 'scls_user_token'

export const getAdminToken = () => localStorage.getItem(ADMIN_TOKEN_KEY)

export const setAdminToken = (token: string) => {
  localStorage.setItem(ADMIN_TOKEN_KEY, token)
}

export const clearAdminToken = () => {
  localStorage.removeItem(ADMIN_TOKEN_KEY)
}

export const getUserToken = () => localStorage.getItem(USER_TOKEN_KEY)

export const setUserToken = (token: string) => {
  localStorage.setItem(USER_TOKEN_KEY, token)
}

export const clearUserToken = () => {
  localStorage.removeItem(USER_TOKEN_KEY)
}
