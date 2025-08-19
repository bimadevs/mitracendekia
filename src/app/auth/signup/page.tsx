'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function SignUp() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    if (password !== confirmPassword) {
      setError('Password tidak cocok')
      setIsLoading(false)
      return
    }

    if (password.length < 6) {
      setError('Password minimal 6 karakter')
      setIsLoading(false)
      return
    }

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, password }),
      })

      const data = await response.json()

      if (response.ok) {
        router.push('/?message=Akun berhasil dibuat. Silakan masuk.')
      } else {
        setError(data.error || 'Terjadi kesalahan')
      }
    } catch (error) {
      setError('Terjadi kesalahan. Silakan coba lagi.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center p-4 signup-page">
      <div className="card signup-card">
        <input 
          className="blind-check" 
          type="checkbox" 
          id="blind-input-signup" 
          name="blindcheck" 
          hidden 
          checked={showPassword}
          onChange={(e) => setShowPassword(e.target.checked)}
        />
        <label htmlFor="blind-input-signup" className="blind_input">
          <span className="hide">Sembunyikan</span>
          <span className="show">Tampilkan</span>
        </label>
        
        <form className="form" onSubmit={handleSubmit}>
          <div className="title">Daftar</div>
          
          <label className="label_input" htmlFor="name-input">Nama Lengkap</label>
          <input 
            spellCheck="false" 
            className="input" 
            type="text" 
            name="name" 
            id="name-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nama lengkap Anda"
            required
          />
          
          <label className="label_input" htmlFor="email-input-signup">Email</label>
          <input 
            spellCheck="false" 
            className="input" 
            type="email" 
            name="email" 
            id="email-input-signup"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nama@email.com"
            required
          />
          
          <label className="label_input" htmlFor="password-input-signup">Password</label>
          <input 
            spellCheck="false" 
            className="input" 
            type="text"
            name="password" 
            id="password-input-signup"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password (min. 6 karakter)"
            style={showPassword ? {} : { WebkitTextSecurity: 'disc' }}
            required
          />
          
          <input 
            className="blind-check-confirm" 
            type="checkbox" 
            id="blind-input-confirm" 
            name="blindcheck-confirm" 
            hidden 
            checked={showConfirmPassword}
            onChange={(e) => setShowConfirmPassword(e.target.checked)}
          />
          <label htmlFor="blind-input-confirm" className="blind_input_confirm">
            <span className="hide">Sembunyikan</span>
            <span className="show">Tampilkan</span>
          </label>
          
          <label className="label_input" htmlFor="confirm-password-input">Konfirmasi Password</label>
          <input 
            spellCheck="false" 
            className="input confirm-password-input" 
            type="text"
            name="confirmPassword" 
            id="confirm-password-input"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Ulangi password"
            style={showConfirmPassword ? {} : { WebkitTextSecurity: 'disc' }}
            required
          />
          
          {error && (
            <div className="text-red-500 text-sm text-center mt-2">
              {error}
            </div>
          )}
          
          <button 
            className="submit signup-submit" 
            type="submit"
            disabled={isLoading}
          >
            {isLoading ? 'Memproses...' : 'Daftar'}
          </button>
        </form>
        
        <label htmlFor="blind-input-signup" className="avatar">
          <svg xmlns="http://www.w3.org/2000/svg" width={35} height={35} viewBox="0 0 64 64" id="monkey">
            <ellipse cx="53.7" cy={33} rx="8.3" ry="8.2" fill="#89664c" />
            <ellipse cx="53.7" cy={33} rx="5.4" ry="5.4" fill="#ffc5d3" />
            <ellipse cx="10.2" cy={33} rx="8.2" ry="8.2" fill="#89664c" />
            <ellipse cx="10.2" cy={33} rx="5.4" ry="5.4" fill="#ffc5d3" />
            <g fill="#89664c">
              <path d="m43.4 10.8c1.1-.6 1.9-.9 1.9-.9-3.2-1.1-6-1.8-8.5-2.1 1.3-1 2.1-1.3 2.1-1.3-20.4-2.9-30.1 9-30.1 19.5h46.4c-.7-7.4-4.8-12.4-11.8-15.2" />
              <path d="m55.3 27.6c0-9.7-10.4-17.6-23.3-17.6s-23.3 7.9-23.3 17.6c0 2.3.6 4.4 1.6 6.4-1 2-1.6 4.2-1.6 6.4 0 9.7 10.4 17.6 23.3 17.6s23.3-7.9 23.3-17.6c0-2.3-.6-4.4-1.6-6.4 1-2 1.6-4.2 1.6-6.4" />
            </g>
            <path d="m52 28.2c0-16.9-20-6.1-20-6.1s-20-10.8-20 6.1c0 4.7 2.9 9 7.5 11.7-1.3 1.7-2.1 3.6-2.1 5.7 0 6.1 6.6 11 14.7 11s14.7-4.9 14.7-11c0-2.1-.8-4-2.1-5.7 4.4-2.7 7.3-7 7.3-11.7" fill="#e0ac7e" />
            <g fill="#3b302a" className="monkey-eye-nose">
              <path d="m35.1 38.7c0 1.1-.4 2.1-1 2.1-.6 0-1-.9-1-2.1 0-1.1.4-2.1 1-2.1.6.1 1 1 1 2.1" />
              <path d="m30.9 38.7c0 1.1-.4 2.1-1 2.1-.6 0-1-.9-1-2.1 0-1.1.4-2.1 1-2.1.5.1 1 1 1 2.1" />
              <ellipse cx="40.7" cy="31.7" rx="3.5" ry="4.5" className="monkey-eye-r" />
              <ellipse cx="23.3" cy="31.7" rx="3.5" ry="4.5" className="monkey-eye-l" />
            </g>
          </svg>
          <svg xmlns="http://www.w3.org/2000/svg" width={35} height={35} viewBox="0 0 64 64" id="monkey-hands">
            <path fill="#89664C" d="M9.4,32.5L2.1,61.9H14c-1.6-7.7,4-21,4-21L9.4,32.5z" />
            <path fill="#FFD6BB" d="M15.8,24.8c0,0,4.9-4.5,9.5-3.9c2.3,0.3-7.1,7.6-7.1,7.6s9.7-8.2,11.7-5.6c1.8,2.3-8.9,9.8-8.9,9.8s10-8.1,9.6-4.6c-0.3,3.8-7.9,12.8-12.5,13.8C11.5,43.2,6.3,39,9.8,24.4C11.6,17,13.3,25.2,15.8,24.8" />
            <path fill="#89664C" d="M54.8,32.5l7.3,29.4H50.2c1.6-7.7-4-21-4-21L54.8,32.5z" />
            <path fill="#FFD6BB" d="M48.4,24.8c0,0-4.9-4.5-9.5-3.9c-2.3,0.3,7.1,7.6,7.1,7.6s-9.7-8.2-11.7-5.6c-1.8,2.3,8.9,9.8,8.9,9.8s-10-8.1-9.7-4.6c0.4,3.8,8,12.8,12.6,13.8c6.6,1.3,11.8-2.9,8.3-17.5C52.6,17,50.9,25.2,48.4,24.8" />
          </svg>
        </label>
        
        <div className="mt-6 text-center">
          <p className="text-gray-600">
            Sudah punya akun?{' '}
            <Link href="/" className="text-green-600 hover:text-green-700 font-medium">
              Masuk sekarang
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}