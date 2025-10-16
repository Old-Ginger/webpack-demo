import './hello'
import React from 'react';
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import '../utils/flexible'
import './index.css'

const pages = require.context('./pages', true, /\.js?$/)
const routes = pages.keys().map((key) => {
    console.log('key = ', key);
    // key 是src下的目录相对路径
    // 例如: ./foo/index.js 所对应的component的组件
    const Component = pages(key).default
    console.log('component = ', Component);
    const path = key
        .replace(/^\.\//, '/')
        .replace(/\.jsx?$/, '')
        .replace(/\/index$/, '')
        .toLowerCase()
    console.log('path', path);

    return <Route
        key={path}
        path={path}
        element={<Component />}
    />

})

const App = () => {
    console.log(window.location.pathname, '----');

    return (
        <BrowserRouter>
            <Routes>
                {routes}
                <Route
                    path='/'
                    element={<div className='bg'>DIY webpack project!!!</div>}
                />
            </Routes>
        </BrowserRouter>
    )
}

const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(<App />)
