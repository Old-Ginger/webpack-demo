const fs = require('fs')
const path = require('path')

// 文件目录获取
const appDirectory = fs.realpathSync(process.cwd())
const resolveApp =relativePath => path.resolve(appDirectory, relativePath);


module.exports = {
    resolveApp,
    appSrc: resolveApp('src'),
    // appHtml: resolveApp('') 
}
