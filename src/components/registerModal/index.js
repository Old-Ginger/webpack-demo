import React, { useEffect, useState } from "react"
import './index.css'
import useSimpleForm from "../useForm"
import Toast from '../toast'
import { respCode } from '../../../utils/constant'
import { handleSetUserInfo } from '../../../utils/common'
import { useNavigate } from 'react-router-dom'

const RegisterModal = ({ handleModal }) => {
    const [ifShowToast, setShowToast] = useState(false)
    const [toastMessage, setToastMessage] = useState('')
    const navigate = useNavigate()

    const {
        values,
        errors,
        register,
        handleSubmit,
        reset
    } = useSimpleForm({
        name: '',
        phone: '',
        password: '',
        repassword: ''
    })
    useEffect(() => {
        console.log('respCode', respCode);

    }, [])
    const handleOnSubmit = () => {
        console.log(errors);
        console.log(Object.values(errors).length);
        console.log(values);
        if (Object.keys(errors).length == 0) {
            setToastMessage('请填写信息！')
            setShowToast(true)
            return;
        }
        if (Object.values(errors).length > 0) {
            fetch('http://localhost:3000/user', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Origin': 'http://localhost:8000',
                    'credential': true
                },
                body: JSON.stringify(values)
            }).then(res => {
                return res.json()
            }).then(res => {
                const {
                    respCd,
                    respMsg,
                    data
                } = res
                if (respCd === respCode.SUCCESS) {
                    handleSetUserInfo(data)
                    navigate('/blogs')
                } else {
                    setToastMessage(respMsg)
                    setShowToast(true)
                }
            })
        }
    }

    return (
        <div className="register_modal">
            <div className="register_modal_form">
                <div className="register_modal_item">
                    <input
                        type='text'
                        name="name"
                        placeholder="请输入用户名"
                        {
                        ...register('name', {
                            required: '用户名不能为空',
                            min: { value: 3, message: '用户名至少3个字符' }
                        })
                        }
                    />
                </div>
                <div className="register_modal_item">
                    <input
                        type='text'
                        name="phone"
                        placeholder="请输入手机号码"
                        {
                        ...register('phone', {
                            required: '手机号码不能为空',
                            pattern: /^(?:(?:\+|00)86)?1[3-9]\d{9}$/,
                            message: '请输入合法手机号码'
                        })
                        }
                    />
                </div>

                <div className="register_modal_item">
                    <input
                        type="password"
                        name="password"
                        placeholder="请输入密码"
                        {
                        ...register('password', {
                            required: '密码不能为空',
                            pattern: /^.{9,}$/,
                            message: '密码长度至少9位！'
                        })
                        }
                    />
                </div>
                <div className="register_modal_item">
                    <input
                        type='text'
                        name="repassword"
                        placeholder="请再次输入密码"
                        {
                        ...register('repassword', {
                            required: '密码不能为空',
                            pattern: /^.{9,}$/,
                            message: '密码长度至少9位！'
                        })
                        }
                    />
                </div>
                <div
                    className="register_modal_btn"
                    onClick={handleSubmit(handleOnSubmit)}
                >
                    登录/注册
                </div>
            </div>
            <Toast
                ifShow={ifShowToast}
                message={toastMessage}
            />
        </div>
    )
}

export default RegisterModal