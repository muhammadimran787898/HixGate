// cookieUtils.js

// Set a cookie with a specified name, value, and expiration time in hours
export const setCookie = (name, value, hours) => {
  let expires = ''
  if (hours) {
    const date = new Date()
    date.setTime(date.getTime() + hours * 60 * 60 * 1000)
    expires = `; expires=${date.toUTCString()}`
  }
  document.cookie = `${name}=${value || ''}${expires}; path=/`
}

// Retrieve the value of a cookie by name
export const getCookie = (name) => {
  const nameEQ = `${name}=`
  const cookies = document.cookie.split(';').map((cookie) => cookie.trim())
  const foundCookie = cookies.find((cookie) => cookie.startsWith(nameEQ))
  return foundCookie ? foundCookie.substring(nameEQ.length) : null
}

// Erase a cookie by name
export const eraseCookie = (name) => {
  document.cookie = `${name}=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;`
}
