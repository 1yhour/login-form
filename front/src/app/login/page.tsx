'use client'
import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";
export default function Login() {
  const { login } = useAuth({ 
    middleware: 'guest',
    redirectIfAuthenticated: '/dashboard' // Adjust this to your home/dashboard route
  })
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<any>({})
  const [status, setStatus] = useState<any>(null)

  const submitForm = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    login({ email, password, setErrors, setStatus })
  }

  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-96">
        <h1 className="text-2xl font-bold mb-6 text-center">Login</h1>

        {/* Status Message */}
        {status && <div className="mb-4 font-medium text-sm text-green-600">{status}</div>}

        <form onSubmit={submitForm} className="flex flex-col gap-4">
          {/* Email */}
          <div>
            <input 
              type="email" 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              className="w-full border p-2 rounded" 
              placeholder="Email" 
              required
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email[0]}</p>}
          </div>

          {/* Password */}
          <div>
            <input 
              type="password" 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              className="w-full border p-2 rounded" 
              placeholder="Password" 
              required
            />
            {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password[0]}</p>}
          </div>

          <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded transition duration-200">
            Login
          </button>
        </form>
      </div>
    </div>
  )
}