import axios from 'axios'

// 创建实例
const service = axios.create({
    baseURL: '/', // 可根据需要配置
    timeout: 10000,
    method: 'post'
})

// 请求拦截器
service.interceptors.request.use(
    config => {

        // 从 localStorage 或其他位置读取 token 并注入
        const token = localStorage.getItem('blog.token')
        if (token) {
            config.headers = config.headers || {}
            config.headers.token = token
        } else {
            // config.headers.token = 'sf-token'
        }
        // 默认 Content-Type
        if (!config.headers) config.headers = {}
        if (!config.headers['Content-Type'] && ['post', 'put', 'patch'].includes((config.method || '').toLowerCase())) {
            config.headers['Content-Type'] = 'application/json'
        }
        return config
    },
    error => Promise.reject(error)
)

// 响应拦截器
service.interceptors.response.use(
    response => {
        let token = response.headers['token']
        if (token) {
            localStorage.setItem('blog.token', token)
            let userInfo = response.data?.data?.user

            console.log('userInfo = ', response, userInfo);
            if (Object.keys(userInfo).length > 0) {
                localStorage.setItem('blog.userInfo', JSON.stringify(userInfo))
            }
        }
        let respData = response.data
        // todo: 当发现登陆超时的时候需要做拦截
        return respData
    },
    error => {
        // 可统一处理错误
        return Promise.reject(error)
    }
)

// 通用请求方法
export default function request(options) {
    return service(options)
}