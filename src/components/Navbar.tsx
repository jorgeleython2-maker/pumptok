// src/components/Navbar.tsx
'use client'

import Link from 'next/link'
import { supabase } from '@/lib/supabase'

export default function Navbar() {
  const user = supabase.auth.getUser()

  return (
    <div className="fixed top-0 left-0 right-0 bg-black/90 backdrop-blur z-50 border-b border-white/10">
      <div className="max-w-md mx-auto flex justify-between items-center p-4">
        <Link href="/" className="text-2xl font-bold">MiniTok</Link>
        
        <div className="flex gap-4">
          <Link href="/upload" className="bg-purple-600 px-4 py-2 rounded-full text-sm font-bold">
            + Subir
          </Link>
          <Link href="/auth" className="border border-white/30 px-4 py-2 rounded-full text-sm">
            {user ? "Perfil" : "Login"}
          </Link>
        </div>
      </div>
    </div>
  )
}