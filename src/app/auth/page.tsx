'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function Auth() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLogin, setIsLogin] = useState(true)
  const router = useRouter()

  const handleAuth = async () => {
    if (isLogin) {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) alert(error.message)
      else router.push('/')
    } else {
      const { error } = await supabase.auth.signUp({ email, password })
      if (error) alert(error.message)
      else alert('Revisa tu email para confirmar!')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 to-pink-900 flex items-center justify-center p-4">
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-10 w-full max-w-md border border-white/20">
        <h1 className="text-5xl font-bold text-center mb-10 text-white">VideoTok</h1>
        
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-4 rounded-2xl mb-4 bg-white/20 placeholder-white/70 text-white"
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-4 rounded-2xl mb-8 bg-white/20 placeholder-white/70 text-white"
        />
        
        <button
          onClick={handleAuth}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 py-5 rounded-2xl font-bold text-xl"
        >
          {isLogin ? "Iniciar Sesión" : "Registrarse"}
        </button>
        
        <p className="text-center mt-6 text-white">
          {isLogin ? "¿No tienes cuenta?" : "¿Ya tienes cuenta?"}{' '}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="font-bold underline"
          >
            {isLogin ? "Regístrate" : "Inicia sesión"}
          </button>
        </p>
      </div>
    </div>
  )
}