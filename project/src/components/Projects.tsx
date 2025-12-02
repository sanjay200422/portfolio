import React from 'react'
import VideoCard from './VideoCard'

const projectsData = [
  {
    id: 1,
    title: 'Sri Banu Jewellery',
    thumbnail: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=225&fit=crop'
  },
  {
    id: 2,
    title: 'Let\'s celebrate every Home Meal | Cookr',
    thumbnail: 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=400&h=225&fit=crop'
  },
  {
    id: 3,
    title: 'Bringing Back Memories | Cookr',
    thumbnail: 'https://images.unsplash.com/photo-1495568720989-d2b541643b0a?w=400&h=225&fit=crop'
  },
  {
    id: 4,
    title: 'Win an Iphone 15 Pro with Cookr',
    thumbnail: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=400&h=225&fit=crop'
  },
  {
    id: 5,
    title: 'Customized foods Available | Cookr',
    thumbnail: 'https://images.unsplash.com/photo-1495521821757-1efb6729352?w=400&h=225&fit=crop'
  },
  {
    id: 6,
    title: 'Homemade Food | Cookr',
    thumbnail: 'https://images.unsplash.com/photo-1495599810694-2fd8cb141076?w=400&h=225&fit=crop'
  },
  {
    id: 7,
    title: 'Ravikumar | Bull Machine',
    thumbnail: 'https://images.unsplash.com/photo-1537924274449-abfc4c7d1a20?w=400&h=225&fit=crop'
  },
  {
    id: 8,
    title: 'Dhana\'s Kitchen | Cookr App',
    thumbnail: 'https://images.unsplash.com/photo-1495599810694-2fd8cb141001?w=400&h=225&fit=crop'
  }
]

export default function Projects() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-black mb-3">Projects</h2>
        <p className="text-gray-600 text-base leading-relaxed">
          I love crafting stories that people can connect with. Here, I've showcased videos I created for different brands and production companies.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {projectsData.map((item) => (
          <VideoCard key={item.id} title={item.title} thumbnail={item.thumbnail} />
        ))}
      </div>
    </section>
  )
}
