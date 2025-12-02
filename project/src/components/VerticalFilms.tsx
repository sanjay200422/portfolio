import React from 'react'

const verticalFilms = [
  {
    id: 1,
    thumbnail: 'https://images.unsplash.com/photo-1535016120754-88f00569e7d8?w=300&h=530&fit=crop'
  },
  {
    id: 2,
    thumbnail: 'https://images.unsplash.com/photo-1498038432885-39229b62a5bf?w=300&h=530&fit=crop'
  },
  {
    id: 3,
    thumbnail: 'https://images.unsplash.com/photo-1516738901601-2e1b62dc0c45?w=300&h=530&fit=crop'
  },
  {
    id: 4,
    thumbnail: 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=300&h=530&fit=crop'
  },
  {
    id: 5,
    thumbnail: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=300&h=530&fit=crop'
  },
  {
    id: 6,
    thumbnail: 'https://images.unsplash.com/photo-1489749798305-4fea3ba63d60?w=300&h=530&fit=crop'
  }
]

export default function VerticalFilms() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-black mb-3">Vertical Films</h2>
        <p className="text-gray-600 text-base leading-relaxed mb-3">
          These are the films that are made for social media purposes.
        </p>
        <p className="text-gray-600 text-base leading-relaxed">
          Here I showcased my videos of different brands and production companies.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-6 md:justify-start md:gap-8">
        {verticalFilms.map((film) => (
          <div
            key={film.id}
            className="flex-shrink-0 w-64 h-96 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 cursor-pointer group"
          >
            <img
              src={film.thumbnail}
              alt={`Vertical film ${film.id}`}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        ))}
      </div>
    </section>
  )
}
