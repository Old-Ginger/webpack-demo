export function handleSetUserInfo(userInfo) {
    localStorage.setItem('user', JSON.stringify(userInfo))
}

export function formDate(ts) {
    const d = new Date(ts)
    const pad = (n) => String(n).padStart(2, '0')
    const Y = d.getFullYear()
    const M = pad(d.getMonth() + 1)
    const D = pad(d.getDate())
    const hh = pad(d.getHours())
    const mm = pad(d.getMinutes())
    return `${Y}年${M}月${D}日 ${hh}:${mm}`
}