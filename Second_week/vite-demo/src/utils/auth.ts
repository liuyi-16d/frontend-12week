// 【干什么】集中管理 token 的读写，避免 4 个地方各写一遍 key
const TOKEN_KEY = 'vite-demo:token'
const USER_KEY = 'vite-demo:user'

export function getToken(): string {
  return localStorage.getItem(TOKEN_KEY) ?? ''
}

export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token)
}

export function removeToken(): void {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
}

export function setUser(name: string): void {
  localStorage.setItem(USER_KEY, name)
}

export function getUser(): string {
  return localStorage.getItem(USER_KEY) ?? ''
}