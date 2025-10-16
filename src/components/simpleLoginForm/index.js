import React from "react";
import useSimpleForm from '../useForm'

function SimpleLoginForm() {
    // 初始化表单，默认值为空
    const {
        values,
        errors,
        register,
        handleSubmit,
        reset
    } = useSimpleForm({
        username: '',
        password: ''
    });

    // 提交处理
    const onSubmit = (data) => {
        console.log(values, '提交数据:', data);
        alert('登录成功！');
        reset(); // 重置表单
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} style={{
            maxWidth: '300px',
            margin: '20px auto',
            position: 'absolute',
            left: '0',
            right: '0',
            top: '0',
            bottom: '0',
            margin: 'auto'
        }}>
            {/* 用户名输入 */}
            <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px' }}>用户名：</label>
                <input
                    type="text"
                    {...register('username', {
                        required: '用户名不能为空',
                        minLength: { value: 3, message: '用户名至少3个字符' }
                    })}
                    style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
                />
                {errors.username && (
                    <span style={{ color: 'red', fontSize: '12px', marginTop: '5px' }}>
                        {errors.username.message}
                    </span>
                )}
            </div>

            {/* 密码输入 */}
            <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px' }}>密码：</label>
                <input
                    type="password"
                    {...register('password', {
                        required: '密码不能为空',
                        minLength: { value: 6, message: '密码至少6个字符' }
                    })}
                    style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
                />
                {errors.password && (
                    <span style={{ color: 'red', fontSize: '12px', marginTop: '5px' }}>
                        {errors.password.message}
                    </span>
                )}
            </div>

            {/* 提交按钮 */}
            <button
                type="submit"
                style={{
                    width: '100%',
                    padding: '10px',
                    backgroundColor: '#007bff',
                    color: 'white',
                    borderRadius: '4px',
                    border: 'none',
                    cursor: 'pointer'
                }}
            >
                登录
            </button>

            {/* 重置按钮 */}
            <button
                type="button"
                onClick={reset}
                style={{
                    width: '100%',
                    padding: '10px',
                    backgroundColor: '#6c757d',
                    color: 'white',
                    borderRadius: '4px',
                    border: 'none',
                    marginTop: '10px',
                    cursor: 'pointer'
                }}
            >
                重置
            </button>
        </form>
    );
}
export default SimpleLoginForm