'use client'

import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";

export default function Register() {
  const { register } = useAuth({ middleware: 'guest' })
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [passwordConfirmation, setPasswordConfirmation] = useState('')
  const [errors, setErrors] = useState<any>({})

  const submitForm = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    register({
      name,
      email,
      password,
      password_confirmation: passwordConfirmation,
      setErrors
    })
  }

  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-96">
        <h1 className="text-2xl font-bold mb-6 text-center">Create Account</h1>
        
        <form onSubmit={submitForm} className="flex flex-col gap-4">
          {/* Name */}
          <div>
            <input 
              type="text" 
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2" 
              placeholder="Name" 
              required 
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name[0]}</p>}
          </div>

          {/* Email */}
          <div>
            <input 
              type="email" 
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2" 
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
              className="w-full border border-gray-300 rounded-md p-2" 
              placeholder="Password" 
              required 
            />
            {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password[0]}</p>}
          </div>

          {/* Confirm Password */}
          <div>
            <input 
              type="password" 
              value={passwordConfirmation}
              onChange={e => setPasswordConfirmation(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2" 
              placeholder="Confirm Password" 
              required 
            />
          </div>

          <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md transition duration-200">
            Register
          </button>
        </form>
      </div>
    </div>
  )
}