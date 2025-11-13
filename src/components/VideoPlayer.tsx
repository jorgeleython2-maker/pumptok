'use client'

import { useRef, useEffect } from 'react'
import { Play, Pause } from 'lucide-react'

export default function VideoPlayer({ video }: { video: any }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(true)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && videoRef.current) {
          videoRef.current.play()
          setIsPlaying(true)
        } else {
          videoRef.current?.pause()
          setIsPlaying(false)
        }
      },
      { threshold: 0.7 }
    )

    if (videoRef.current) observer.observe(videoRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="relative bg-black rounded-3xl overflow-hidden shadow-2xl">
      <video
        ref={videoRef}
        src={video.video_url}
        poster={video.thumbnail_url}
        loop
        playsInline
        muted
        className="w-full aspect-[9/16] object-cover"
      />
      
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
        <p className="text-white font-bold text-lg">@{video.user_email?.split('@')[0] || 'anónimo'}</p>
      </div>

      {!isPlaying && (
        <div className="absolute inset-0 flex items-center justify-center">
          <Play className="w-20 h-20 text-white/80" />
        </div>
      )}
    </div>
  )
}