import { useState, useCallback, useRef } from 'react';

// 简版useForm Hook
function useSimpleForm(defaultValues = {}) {
    const [values, setValues] = useState(defaultValues); // 存储表单值
    const [errors, setErrors] = useState({}); // 存储验证错误
    const fieldsRef = useRef({}); // 存储字段引用（用于获取DOM元素）

    // 注册字段：类似react-hook-form的register
    const register = useCallback((name, rules = {}) => {
        // 返回一个对象，包含onChange/onBlur/onValueChange事件处理器
        return {
            onChange: (e) => {
                const newValue = e.target.value;
                setValues(prev => ({ ...prev, [name]: newValue }));
                validateField(name, newValue, rules); // 输入时实时验证
            },
            onBlur: () => validateField(name, values[name], rules), // 失焦时验证
            ref: (el) => { fieldsRef.current[name] = el; } // 存储DOM引用
        };
    }, [values]);

    // 手动设置字段值：类似setValue
    const setValue = useCallback((name, value) => {
        setValues(prev => ({ ...prev, [name]: value }));
        validateField(name, value, fieldsRef.current[name]?.rules || {}); // 设置值时验证
    }, []);

    // 获取单个字段值
    const getValue = useCallback((name) => values[name] || '', [values]);

    // 触发字段验证
    const triggerValidation = useCallback((name) => {
        const fieldValue = values[name];
        const fieldRules = fieldsRef.current[name]?.rules || {};
        validateField(name, fieldValue, fieldRules);
    }, [values]);

    // 验证单个字段
    const validateField = (name, value, rules) => {
        let error = null;
        // 同步验证：必填、pattern、min/max等
        if (rules.required && !value.trim()) {
            error = { type: 'required', message: rules.required };
        } else if (rules.pattern && !rules.pattern.test(value)) {
            error = { type: 'pattern', message: rules.message };
        } else if (rules.min && value.length < rules.min.value) {
            error = { type: 'min', message: rules.min.message };
        } else if (rules.max && value.length > rules.max.value) {
            error = { type: 'max', message: rules.max.message };
        }
        // 更新错误状态
        setErrors(prev => ({ ...prev, [name]: error }));
        return error === null; // 返回是否验证通过
    };

    // 提交表单：类似handleSubmit
    const handleSubmit = useCallback((onSubmit) => (e) => {
        e.preventDefault();
        // 验证所有字段
        let isValid = true;
        Object.keys(fieldsRef.current).forEach(name => {
            const fieldRules = fieldsRef.current[name]?.rules || {};
            if (!validateField(name, values[name], fieldRules)) {
                isValid = false;
            }
        });
        if (isValid) {
            onSubmit(values); // 验证通过，调用onSubmit
        }
    }, [values]);

    // 重置表单
    const reset = useCallback((newDefaults = defaultValues) => {
        setValues(newDefaults);
        setErrors({});
    }, [defaultValues]);

    return {
        values,
        errors,
        register,
        setValue,
        getValue,
        handleSubmit,
        reset,
        triggerValidation
    };
}

export default useSimpleForm