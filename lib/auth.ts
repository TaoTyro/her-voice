export function isUserLoggedIn(): boolean {
  if (typeof window === "undefined") return false
  const session = localStorage.getItem("userSession")
  return session ? JSON.parse(session).loggedIn : false
}

export function getUserInfo() {
  if (typeof window === "undefined") return null
  const session = localStorage.getItem("userSession")
  return session ? JSON.parse(session) : null
}

export function logout() {
  if (typeof window === "undefined") return
  localStorage.removeItem("userSession")
}
