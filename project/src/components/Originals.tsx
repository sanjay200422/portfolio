import React from 'react'
import VideoCard from './VideoCard'


const originalsData = [
  {
    id: 1,
    title: 'MR INNOCENT LAST DAY SHOOT | VLOG ',
    thumbnail: 'https://i.ytimg.com/vi/oqeqA3ukx0M/hqdefault.jpg',
    videoUrl: 'https://youtu.be/jmzbl_f29zQ?si=Tj3pOXGznmlgV34V'
  },
  {
    id: 2,
    title: 'THE FACE OF ABI |VLOGS ',
    thumbnail: 'https://i.ytimg.com/vi/FXodU1KFurs/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/FXodU1KFurs'
  },
  {
    id: 3,
    title: 'Human & Encyclopedia | Dev Abishek Originals',
    thumbnail: 'https://i.ytimg.com/vi/vcoMNX-KLTc/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/vcoMNX-KLTc'
  },
  {
    id: 4,
    title: 'Eternal Dream | Dev Abishek Originals',
    thumbnail: 'https://i.ytimg.com/vi/AuuiIQU-okQ/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/AuuiIQU-okQ'
  },
  {
    id: 5,
    title: 'Peppered Egg 2020 | 2D Animated Short Film',
    thumbnail: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=400&h=225&fit=crop',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
  },
  {
    id: 6,
    title: 'தனித்திருப்பது என் மகனைக்காண | Dev Abishek Originals',
    thumbnail: 'https://i.ytimg.com/vi/oKr_T8Hi6uc/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/oKr_T8Hi6uc'
  },
  {
    id: 7,
    title: 'I Went to Ladakh With No Plan—Here\'s What Happened',
    thumbnail: 'https://i.ytimg.com/vi/fU82IIEoDEM/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/fU82IIEoDEM'
  },
  {
    id: 8,
    title: 'Beauty of trying anyway',
    thumbnail: 'https://i.ytimg.com/vi/lZsI2-kwtXo/hqdefault.jpg',
    videoUrl: 'https://www.youtube.com/embed/lZsI2-kwtXo'
  }
]

const handleVideoClick = (url) => {
  window.open(url, "_blank"); // Opens YouTube video in new tab
};

export default function Originals() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-black mb-3">Originals</h2>
        <p className="text-gray-600 text-base leading-relaxed">
          This playlist is a collection of experimental films I have created.
        </p>
      </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {originalsData.map((item) => (
            <VideoCard key={item.id} title={item.title} thumbnail={item.thumbnail} videoUrl={item.videoUrl}       // 👈 added
            onClick={() => handleVideoClick(item.videoUrl)}/>
          ))}
        </div>
    </section>
  )
}
