'use client'

import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import { useEffect, useState } from 'react'

export default function Navbar() {
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user))
  }, [])

  const logout = () => supabase.auth.signOut()

  return (
    <div className="fixed top-0 left-0 right-0 bg-black/90 backdrop-blur z-50 border-b border-white/10">
      <div className="max-w-2xl mx-auto flex justify-between items-center p-4">
        <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
          VideoTok
        </Link>
        
        <div className="flex gap-3">
          <Link href="/upload" className="bg-gradient-to-r from-purple-600 to-pink-600 px-5 py-2 rounded-full text-sm font-bold">
            + Subir
          </Link>
          {user ? (
            <button onClick={logout} className="border border-white/30 px-5 py-2 rounded-full text-sm">
              Salir
            </button>
          ) : (
            <Link href="/auth" className="border border-white/30 px-5 py-2 rounded-full text-sm">
              Login
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}