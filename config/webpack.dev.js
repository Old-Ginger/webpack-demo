const { merge } = require('webpack-merge')
const { resolveApp } = require('../utils/pathResolve')
const webpack = require('webpack')
const common = require('./webpack.common')
const { detectPort } = require('detect-port')
const { MyPlugin } = require('../utils/myWebpackPlugin')

const DEFAULT_PORT = 8000

module.exports = async () => {
    const port = await detectPort(DEFAULT_PORT)
    console.log('MyPlugin = ', MyPlugin);

    return merge(common, {
        output: {
            // bundle的名称
            filename: '[name].bundle.js',
            // bundle的文件路径
            path: resolveApp('dist'),
            // 编译前清除目录
            clean: true,
            publicPath: '/'
        },
        mode: 'development',
        devtool: 'eval-cheap-module-source-map',
        devServer: {
            // 告诉服务器从哪儿提供内容，只有在你想要提供静态文件时候才需要
            static: {
                directory: resolveApp('dist')
            },
            open: true,
            port,
            historyApiFallback: true,
            proxy: [
                {
                    context: ['/server'],
                    target: 'http://localhost:3000',
                    changeOrigin: true,
                    secure: false,
                    pathRewrite: { '^/server': '' }
                }
            ]
        },
        plugins: [
            new webpack.HotModuleReplacementPlugin(),
            new MyPlugin()
        ],
        // proxy: {
        //     "/blog": {
        //         "target": "http://localhost:3000/blog/",
        //         "changeOrigin": true
        //     }
        // }
    })
}