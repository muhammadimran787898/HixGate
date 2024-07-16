export function setCookie(name, value, hours) {
  var expires = ''
  if (hours) {
    var date = new Date()
    date.setTime(date.getTime() + hours * 60 * 60 * 1000)
    expires = '; expires=' + date.toUTCString()
  }
  document.cookie = name + '=' + (value || '') + expires + '; path=/'
}

export function getCookie(name) {
  const nameEQ = name + '='
  const cookies = document.cookie.split(';').map((cookie) => cookie.trim())
  const foundCookie = cookies.find((cookie) => cookie.startsWith(nameEQ))
  return foundCookie ? foundCookie.substring(nameEQ.length) : null
}

export function eraseCookie(name) {
  document.cookie = `${name}=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;`
}
