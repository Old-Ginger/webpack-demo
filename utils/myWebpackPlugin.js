class MyPlugin {
    apply(compiler) {
        compiler.hooks.compile.tap("myPlugin", compiler => {
            // console.log(JSON.stringify(compiler))
            console.log('myPlugin: doing hook 触发，开始编译！');
        })
        compiler.hooks.done.tap("myPlugin", (stats) => {
            // console.log(stats)
            console.log('myPlugin: done hook 触发，编译完成！');

        })
    }
}
module.exports = {
    MyPlugin
}