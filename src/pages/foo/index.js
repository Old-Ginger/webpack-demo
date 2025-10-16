import React, { useState } from "react";
import { observer } from 'mobx-react'
import { observable } from 'mobx'
import './index.css'

const appState = observable({
    count: 0
})
appState.increment = function () {
    this.count++
}

appState.decrement = function () {
    this.count--
}
@observer class Foo extends React.Component {

    handleInc = () => {
        appState.increment()
    }

    handleDec = () => {
        appState.decrement()
    }

    render() {
        return (
            <div>
                Counter: {appState.count} <br />
                <button onClick={this.handleInc}>+</button>
                <button onClick={this.handleDec}>-</button>
            </div>
        )
    }
}
export default Foo;