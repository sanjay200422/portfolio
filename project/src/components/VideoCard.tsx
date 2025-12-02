import React, { useState } from 'react'
import { Play } from 'lucide-react'

interface VideoCardProps {
  title: string
  thumbnail: string
  videoUrl?: string
}

export default function VideoCard({ title, thumbnail, videoUrl }: VideoCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  const handleClick = () => {
    if (videoUrl) {
      window.open(videoUrl, "_blank")   // Opens video in new tab
    } else {
      console.warn("No video URL provided")
    }
  }

  return (
    <div
      className="group cursor-pointer overflow-hidden rounded-lg bg-gray-100"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}                     // 👈 added click handler
    >
      <div className="relative w-full pt-[56.25%]">
        <img
          src={thumbnail}
          alt={title}
          className={`absolute inset-0 w-full h-full object-cover transition-transform duration-500 ${
            isHovered ? 'scale-105' : 'scale-100'
          }`}
        />

        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />

        {isHovered && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center transition-transform duration-300 scale-100 group-hover:scale-110">
              <Play size={32} className="fill-black text-black ml-1" />
            </div>
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="text-sm font-medium text-gray-800 line-clamp-3 group-hover:text-black transition-colors">
          {title}
        </h3>
      </div>
    </div>
  )
}
