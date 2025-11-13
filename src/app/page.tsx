// src/app/page.tsx
import { supabase } from '@/lib/supabase'
import VideoPlayer from '@/components/VideoPlayer'

async function getVideos() {
  const { data } = await supabase
    .from('videos')
    .select('*')
    .order('created_at', { ascending: false })
  return data || []
}

export default async function Home() {
  const videos = await getVideos()

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-md mx-auto pt-20 pb-40">
        <h1 className="text-center text-3xl font-bold mb-8">MiniTok</h1>
        
        <div className="space-y-4">
          {videos.map((video) => (
            <VideoPlayer key={video.id} video={video} />
          ))}
        </div>
      </div>
    </div>
  )
}