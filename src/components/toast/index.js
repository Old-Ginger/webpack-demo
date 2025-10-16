import React, { useEffect } from "react"
import './index.css'

const Toast = ({ message = '操作成功！！！！！', ifShow, duration = 3000 }) => {
    useEffect(() => {
        if (ifShow) {
            const toast = document.getElementById('toast')
            const messageEl = document.getElementById('toast-message')
            messageEl.textContent = message
            toast.show()
            setTimeout(() => {
                toast.close();
            }, duration);
        }
    }, [ifShow])

    return <dialog id="toast" class="toast">
        <div class="toast-content">
            <span id="toast-message">操作成功！</span>
        </div>
    </dialog>

}

export default Toast