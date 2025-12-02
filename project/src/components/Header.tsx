import React from 'react'
import { Mail, Instagram, Youtube } from 'lucide-react'

interface HeaderProps {
  activeSection: 'originals' | 'projects' | 'vertical'
  setActiveSection: (section: 'originals' | 'projects' | 'vertical') => void
}

export default function Header({ activeSection, setActiveSection }: HeaderProps) {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-3">
            <div className="w-12 h-8 bg-black rounded"></div>
            <h1 className="text-xl font-semibold text-black">Sanjay </h1>
          </div>
          <div className="flex items-center gap-6">
            <button className="text-gray-600 hover:text-black transition">
              <Instagram size={24} />
            </button>
            <button className="text-gray-600 hover:text-black transition">
              <Mail size={24} />
            </button>
            <button className="text-gray-600 hover:text-black transition">
              <Youtube size={24} />
            </button>
          </div>
        </div>

        <nav className="flex gap-12 text-sm font-medium">
          <button
            onClick={() => setActiveSection('originals')}
            className={`pb-2 transition-colors border-b-2 ${
              activeSection === 'originals'
                ? 'text-black border-black'
                : 'text-gray-500 border-transparent hover:text-black'
            }`}
          >
            Originals
          </button>
          <button
            onClick={() => setActiveSection('projects')}
            className={`pb-2 transition-colors border-b-2 ${
              activeSection === 'projects'
                ? 'text-black border-black'
                : 'text-gray-500 border-transparent hover:text-black'
            }`}
          >
            Projects
          </button>
          <button
            onClick={() => setActiveSection('vertical')}
            className={`pb-2 transition-colors border-b-2 ${
              activeSection === 'vertical'
                ? 'text-black border-black'
                : 'text-gray-500 border-transparent hover:text-black'
            }`}
          >
            Vertical Films
          </button>
        </nav>
      </div>
    </header>
  )
}
