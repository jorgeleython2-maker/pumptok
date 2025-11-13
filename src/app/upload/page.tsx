// src/app/upload/page.tsx
'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function Upload() {
  const [file, setFile] = useState<File | null>(null)
  const [uploading, setUploading] = useState(false)
  const router = useRouter()

  const handleUpload = async () => {
    if (!file) return

    setUploading(true)
    const user = (await supabase.auth.getUser()).data.user
    if (!user) {
      alert("Debes iniciar sesión")
      return
    }

    const fileExt = file.name.split('.').pop()
    const fileName = `${Math.random().toString(36)}.${fileExt}`
    const { error: uploadError } = await supabase.storage
      .from('videos')
      .upload(fileName, file)

    if (uploadError) {
      alert("Error subiendo: " + uploadError.message)
      setUploading(false)
      return
    }

    const { data: { publicUrl } } = supabase.storage
      .from('videos')
      .getPublicUrl(fileName)

    await supabase
      .from('videos')
      .insert({
        user_id: user.id,
        video_url: publicUrl
      })

    setUploading(false)
    router.push('/')
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-600 to-blue-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-8 max-w-md w-full">
        <h1 className="text-3xl font-bold text-center mb-8">Subir Video</h1>
        
        <input
          type="file"
          accept="video/mp4,video/mov"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          className="w-full p-4 border-2 border-dashed border-purple-400 rounded-xl"
        />
        
        <button
          onClick={handleUpload}
          disabled={!file || uploading}
          className="mt-6 w-full bg-purple-600 text-white py-4 rounded-xl font-bold text-xl disabled:opacity-50"
        >
          {uploading ? "Subiendo..." : "Publicar Video"}
        </button>
      </div>
    </div>
  )
}