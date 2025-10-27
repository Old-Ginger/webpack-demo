export function handleSetUserInfo(userInfo) {
    localStorage.setItem('user', JSON.stringify(userInfo))
}

export function handleGetUserInfo() {
    let userInfo = localStorage.getItem('blog.userInfo')
    if (Object.keys(userInfo).length > 0) {
        return JSON.parse(userInfo)
    } else {
        return {}
    }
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

export function clearUserInfo() {
    localStorage.removeItem('blog.userInfo')
    localStorage.removeItem('blog.token')
}

export function handleJumpBack() {
    window.history.back()
}