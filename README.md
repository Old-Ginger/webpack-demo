## 项目介绍
这是一个前端项目，项目的内容是建立一个博客前端。

### 项目结构
|__config(项目配置)
|
|__dist(项目打包产物)
|
|__public(公共资源文件)
|
|__src(页面)
    |__assets(页面所需的静态资源)
    |__components(页面公共组件)
    |__pages
|
|__utils(公共方法)


### 约定路由
1. ./user/index.js 匹配/user
2. ./user.js 匹配/user
3. ./user/[id].js   动态路由​：/user/任意ID 匹配 /user/123→ id=123
4. ./user/$index.js 动态路由​：/user/任意ID 匹配 /user/123→ id=123