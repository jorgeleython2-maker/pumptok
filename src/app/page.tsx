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
    <div className="min-h-screen bg-black">
      <div className="max-w-2xl mx-auto pt-24 pb-32 px-4">
        <h1 className="text-center text-4xl font-bold mb-8 bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
          Videos Virales
        </h1>
        
        <div className="space-y-6">
          {videos.length === 0 ? (
            <p className="text-center text-gray-400 text-xl">Aún no hay videos. ¡Sé el primero en subir uno!</p>
          ) : (
            videos.map((video: any) => (
              <VideoPlayer key={video.id} video={video} />
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export const revalidate = 10