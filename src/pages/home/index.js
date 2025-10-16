import React, {
    useEffect,
    useLayoutEffect,
    useState
} from 'react'
import { useNavigate } from 'react-router-dom'
import './index.css'
import RegisterModal from '../../components/registerModal'
import useSimpleForm from '../../components/useForm'
import Toast from '../../components/toast'
import { respCode } from '../../../utils/constant'
import request from '../../../utils/request'
const Home = () => {
    const [ifShowToast, setShowToast] = useState(false)
    const [toastMessage, setToastMessage] = useState('')
    const [ifShowRegisterModal, setShowRegisterModal] = useState(false)
    const navigate = useNavigate()

    const {
        values,
        errors,
        register,
        handleSubmit,
    } = useSimpleForm({
        name: '',
        phone: '',
        password: ''
    })


    const handleJumpBlogs = () => {
        if (Object.keys(errors).length == 0) {
            setToastMessage('请填写信息！')
            setShowToast(true)
            return;
        }
        if (Object.values(errors).length > 0) {
            request({
                url: '/server/userLogin',
                method: 'POST',
                data: { ...values, ts: Date.now() }
            }).then(resp => {
                console.log('resp = ', resp);
                const { respCd } = resp
                if (respCd === respCode.SUCCESS) {
                    navigate('/blogs')
                }
            }).catch(err => {
                console.log('err = ', err);
            })
            // fetch('http://localhost:3000/userLogin', {
            //     method: 'POST',
            //     headers: {
            //         'Content-Type': 'application/json',
            //         'Accept': 'application/json',
            //         'Origin': 'http://localhost:8000',
            //         'credential': true
            //     },
            //     body: JSON.stringify(values)
            // }).then(res => {
            //     return res.json()
            // }).then(resp => {
            //     console.log('resp = ', resp);
            //     const { respCd } = resp
            //     if (respCd === respCode.SUCCESS) {
            //         navigate('/blogs')
            //     }
            // })
        }
    }

    const handleRegisterModal = () => {
        setShowRegisterModal(prev => {
            return !prev
        })
        // setShowRegisterModal(true)
    }
    return (
        <div className='home_bg'>
            <div className='log_cntnr'>
                <div className='log_item'>
                    <label>用户名&nbsp;&nbsp;</label>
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
                <div className='log_item'>
                    <label>手机号&nbsp;&nbsp;</label>
                    <input
                        type='tel'
                        name='phone'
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
                <div>
                    <label>密码&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</label>
                    <input
                        type='password'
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
                <div className='btn_group'>
                    <div
                        className='log_btn'
                        onClick={handleSubmit(handleJumpBlogs)}
                    >登陆</div>
                    <div
                        className='register_btn'
                        onClick={handleRegisterModal}
                    >注册</div>
                </div>
            </div>
            {
                ifShowRegisterModal && <RegisterModal />
            }
            <Toast
                ifShow={ifShowToast}
                message={toastMessage}
            />
        </div>
    )
}

export default Home