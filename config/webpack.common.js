const HtmlWebpackPlugin = require("html-webpack-plugin");
const { resolveApp, appSrc } = require("../utils/pathResolve");
const { options } = require("kolorist");
console.log('sdfsdfs');

module.exports = {
    entry: './src/index.js',
    output: {
        filename: '[name].[contenthash].bundle.js',
        path: resolveApp('dist'),
        clean: true
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: 'public/index.html'
        })
    ],
    module: {
        rules: [
            {
                test: /\.(png|svg|gif|jpg|jpeg)$/i,
                include: resolveApp('src'),
                type: 'asset/resource'
            },
            {
                test: /\.css$/,
                include: appSrc,
                use: [
                    'style-loader',
                    'css-loader',
                    {
                        loader: 'postcss-loader',
                        options: {
                            postcssOptions: {
                                plugins: [
                                    require('postcss-pxtorem')({
                                        rootValue: 75,
                                        propList: ['*'],
                                    })
                                ]
                            }


                        }
                    }

                ]
            },
            {
                test: '/\.module\.(scss|sass)$/',
                include: appSrc,
                use: [
                    'style-loader',
                    {
                        loader: 'css-loader',
                        options: {
                            modules: true,
                            importLoaders: 2
                        }
                    },
                    {
                        loader: 'postcss-loader',
                        options: {
                            postcssOptions: {
                                plugins: [
                                    [
                                        // postcss-preset-env 包含 autoprefixer
                                        'postcss-preset-env',
                                    ],
                                ]
                            }
                        }
                    }
                ]
            },
            {
                test: /\.(js|ts|jsx|tsx)$/,
                include: appSrc,
                use: [
                    {
                        loader: 'esbuild-loader',
                        options: {
                            loader: 'jsx',
                            target: 'es2015',
                        },
                    }
                ]
            }
        ]
    }
}