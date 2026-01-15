'use client'

import { useState } from 'react'
import Image from 'next/image'

interface Listing {
  id: number
  title: string
  category: string
  image: string
  activeSlide: number
}

const initialListings: Listing[] = [
  {
    id: 1,
    title: 'Urban Prime Plaza Premiere',
    category: 'MOST CLICKED',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop',
    activeSlide: 0
  },
  {
    id: 2,
    title: 'Urban Prime Plaza Premiere',
    category: 'MOST WATCHLISTED',
    image: 'https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?w=800&h=600&fit=crop',
    activeSlide: 1
  },
  {
    id: 3,
    title: 'Urban Prime Plaza Premiere',
    category: 'HOTTEST LISTING',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop',
    activeSlide: 2
  }
]

const totalSlides = 5

export default function FeaturedListings() {
  const [listings, setListings] = useState<Listing[]>(initialListings)

  const handleSlideChange = (listingId: number, slideIndex: number) => {
    setListings(listings.map(listing => 
      listing.id === listingId 
        ? { ...listing, activeSlide: slideIndex }
        : listing
    ))
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {listings.map((listing) => (
        <div 
          key={listing.id}
          className="relative rounded-2xl overflow-hidden group cursor-pointer shadow-lg hover:shadow-xl transition-shadow"
        >
          <div className="aspect-[4/3] relative">
            <Image 
              src={listing.image} 
              alt={listing.title}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          </div>
          
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            <div className="text-xs font-bold tracking-wider mb-2 opacity-90">
              {listing.category}
            </div>
            <h3 className="text-xl font-bold mb-4">{listing.title}</h3>
            
            {/* Carousel dots */}
            <div className="flex items-center gap-1.5">
              {Array.from({ length: totalSlides }).map((_, index) => (
                <button 
                  key={index}
                  className={`h-1.5 rounded-full transition-all ${
                    listing.activeSlide === index 
                      ? 'w-6 bg-white' 
                      : 'w-1.5 bg-white/50 hover:bg-white/75'
                  }`}
                  onClick={(e) => {
                    e.stopPropagation()
                    handleSlideChange(listing.id, index)
                  }}
                />
              ))}
            </div>
          </div>
          
          {/* Chat button */}
          <button 
            className="absolute bottom-6 right-6 w-12 h-12 bg-gray-900/90 hover:bg-gray-900 rounded-full flex items-center justify-center transition-colors"
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
            </svg>
          </button>
        </div>
      ))}
    </div>
  )
}
