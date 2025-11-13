'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import { FFmpeg } from '@ffmpeg/ffmpeg'
import { fetchFile, toBlobURL } from '@ffmpeg/util'

export default function Upload() {
  const [file, setFile] = useState<File | null>(null)
  const [uploading, setUploading] = useState(false)
  const [thumbnail, setThumbnail] = useState<string>('')
  const router = useRouter()

  const generateThumbnail = async (file: File) => {
    const ffmpeg = new FFmpeg()
    await ffmpeg.load({
      coreURL: await toBlobURL(
        'https://unpkg.com/@ffmpeg/core@0.12.6/ffmpeg-core.js',
        'text/javascript'
      ),
    })

    ffmpeg.writeFile('video', await fetchFile(file))
    await ffmpeg.exec(['-i', 'video', '-ss', '00:00:01', '-vframes', '1', 'thumb.png'])
    const data = await ffmpeg.readFile('thumb.png')
    const blob = new Blob([data], { type: 'image/png' })
    return URL.createObjectURL(blob)
  }

  const handleUpload = async () => {
    if (!file) return
    setUploading(true)

    const user = (await supabase.auth.getUser()).data.user
    if (!user) {
      alert('Debes iniciar sesión')
      setUploading(false)
      return
    }

    const thumbUrl = await generateThumbnail(file)
    setThumbnail(thumbUrl)

    const fileExt = file.name.split('.').pop()
    const fileName = `${Math.random().toString(36)}.${fileExt}`
    
    const { error: uploadError } = await supabase.storage
      .from('videos')
      .upload(fileName, file)

    if (uploadError) {
      alert('Error: ' + uploadError.message)
      setUploading(false)
      return
    }

    const { data: { publicUrl } } = supabase.storage
      .from('videos')
      .getPublicUrl(fileName)

    const thumbFile = await fetch(thumbUrl).then(r => r.blob())
    const thumbName = `thumb_${fileName}.png`
    await supabase.storage.from('videos').upload(thumbName, thumbFile)

    const { data: { publicUrl: thumbPublic } } = supabase.storage
      .from('videos')
      .getPublicUrl(thumbName)

    await supabase.from('videos').insert({
      user_id: user.id,
      user_email: user.email,
      video_url: publicUrl,
      thumbnail_url: thumbPublic
    })

    setUploading(false)
    router.push('/')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-900 to-red-900 flex items-center justify-center p-4">
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-10 max-w-md w-full border border-white/20">
        <h1 className="text-4xl font-bold text-center mb-8 text-white">Subir Video</h1>
        
        <input
          type="file"
          accept="video/mp4,video/mov,video/avi"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          className="w-full p-6 border-2 border-dashed border-white/40 rounded-2xl text-white file:mr-4 file:py-3 file:px-6 file:rounded-full file:border-0 file:bg-gradient-to-r file:from-purple-600 file:to-pink-600 file:font-bold"
        />
        
        {thumbnail && (
          <img src={thumbnail} alt="thumb" className="w-full rounded-2xl mt-4" />
        )}

        <button
          onClick={handleUpload}
          disabled={!file || uploading}
          className="mt-8 w-full bg-gradient-to-r from-purple-600 to-pink-600 py-5 rounded-2xl font-bold text-xl disabled:opacity-50 transition-all hover:scale-105"
        >
          {uploading ? "Subiendo video..." : "Publicar Video"}
        </button>
      </div>
    </div>
  )
}