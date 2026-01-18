import { useState } from 'react'
import './App.css'

type FormData = {
    email: string
    surname: string
    password: string
    confirmPassword: string
}

type FormErrors = {
    email?: string
    surname?: string
    password?: string
    confirmPassword?: string
}

function App() {
    const [formData, setFormData] = useState<FormData>({
        email: '',
        surname: '',
        password: '',
        confirmPassword: ''
    })

    const [errors, setErrors] = useState<FormErrors>({})
    const [success, setSuccess] = useState<string>('')
    const [showPassword, setShowPassword] = useState(false)


    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target

        setFormData({
            ...formData,
            [name]: value
        })

        // прибираємо помилку для конкретного поля при вводі
        setErrors({
            ...errors,
            [name]: undefined
        })
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setSuccess('')

        const newErrors: FormErrors = {}

        if (!formData.email) {
            newErrors.email = 'Введіть email'
        } else if (!formData.email.includes('@')) {
            newErrors.email = 'Некоректний email'
        }

        if (!formData.surname) {
            newErrors.surname = 'Введіть прізвище'
        }

        if (!formData.password) {
            newErrors.password = 'Введіть пароль'
        } else if (formData.password.length < 6) {
            newErrors.password = 'Мінімум 6 символів'
        }

        if (!formData.confirmPassword) {
            newErrors.confirmPassword = 'Повторіть пароль'
        } else if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Паролі не співпадають'
        }

        setErrors(newErrors)

        if (Object.keys(newErrors).length > 0) return

        try {
            await fetch('https://jsonplaceholder.typicode.com/posts', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            })

            setSuccess('✅ Реєстрація успішна')
            setFormData({
                email: '',
                surname: '',
                password: '',
                confirmPassword: ''
            })
        } catch {
            setErrors({ email: '❌ Помилка сервера' })
        }
    }

    const inputClass = (field: keyof FormErrors) =>
        `w-full rounded-md border px-3 py-2 transition
        ${errors[field] ? 'border-red-500' : 'border-slate-300'}`

    return (
        <div className="container mx-auto px-4 py-16">
            <h1 className="mb-6 text-center text-4xl font-bold">
                Реєстрація користувача
            </h1>

            <form
                onSubmit={handleSubmit}
                className="mx-auto max-w-md space-y-5"
            >
                {/* Email */}
                <div>
                    <label className="block mb-1 text-sm text-slate-600">
                        Електронна пошта
                    </label>
                    <input
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={inputClass('email')}
                        placeholder="email@gmail.com"
                    />
                    {errors.email && (
                        <p className="text-red-500 text-sm mt-1">
                            {errors.email}
                        </p>
                    )}
                </div>

                {/* Surname */}
                <div>
                    <label className="block mb-1 text-sm text-slate-600">
                        Прізвище
                    </label>
                    <input
                        name="surname"
                        value={formData.surname}
                        onChange={handleChange}
                        className={inputClass('surname')}
                    />
                    {errors.surname && (
                        <p className="text-red-500 text-sm mt-1">
                            {errors.surname}
                        </p>
                    )}
                </div>

                {/* Password */}
                <div className="relative">
                    <input
                        type={showPassword ? 'text' : 'password'}
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        className={inputClass('password')}
                    />

                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-blue-600"
                    >
                        {showPassword ? '😎' : '😊'}
                    </button>
                </div>

                {/* Confirm Password */}
                <div className="relative">
                    <input
                        type={showPassword ? 'text' : 'password'}
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        className={inputClass('confirmPassword')}
                    />

                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-blue-600"
                    >
                        {showPassword ? '😎' : '😊'}
                    </button>
                </div>


                <button
                    type="submit"
                    className="w-full rounded-md bg-blue-600 py-2 text-white hover:bg-blue-700 transition"
                >
                    Зареєструватися
                </button>

                {success && (
                    <p className="text-green-600 text-center">{success}</p>
                )}
            </form>
        </div>
    )
}

export default App
