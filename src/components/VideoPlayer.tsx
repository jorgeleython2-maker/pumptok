
// src/components/VideoPlayer.tsx
'use client'

import { useRef, useEffect } from 'react'

export default function VideoPlayer({ video }: any) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          videoRef.current?.play()
        } else {
          videoRef.current?.pause()
        }
      },
      { threshold: 0.7 }
    )

    if (videoRef.current) observer.observe(videoRef.current)

    return () => observer.disconnect()
  }, [])

  return (
    <div className="relative bg-black rounded-2xl overflow-hidden">
      <video
        ref={videoRef}
        src={video.video_url}
        poster={video.thumbnail_url}
        loop
        playsInline
        className="w-full aspect-[9/16] object-cover"
        controls
      />
      <div className="absolute bottom-4 left-4 right-4">
        <p className="text-white font-semibold bg-black/50 rounded px-2 py-1 inline-block">
          @{video.user_id?.slice(0,8)}
        </p>
      </div>
    </div>
  )
}