"use client"

import React, { useState } from 'react'
import Image from 'next/image'
import { spraycarnations } from '@/constants/carnation'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'

const SprayCarnationsPage = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-12">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Spray Carnation Collection
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Discover our exquisite spray carnation varieties, featuring multiple blooms per stem. 
            Ideal for bouquets, arrangements, and commercial production with exceptional yield and quality.
          </p>
          <div className="flex justify-center gap-3 mt-6">
            <Badge variant="secondary" className="px-4 py-2 text-sm">
              Multiple Blooms
            </Badge>
            <Badge variant="secondary" className="px-4 py-2 text-sm">
              High Yield
            </Badge>
            <Badge variant="secondary" className="px-4 py-2 text-sm">
              Premium Quality
            </Badge>
          </div>
        </div>

        {/* Spray Carnation Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {spraycarnations.map((flower) => (
            <Card 
              key={flower.id}
              className="group overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-white dark:bg-gray-800 border-0"
              onMouseEnter={() => setHoveredCard(flower.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-purple-100 to-purple-50 dark:from-gray-700 dark:to-gray-800">
                {/* Image with hover effect */}
                <div className="relative w-full h-full">
                  <Image
                    src={hoveredCard === flower.id ? flower.hoveredImg : flower.imgUrl}
                    alt={flower.name}
                    fill
                    className="object-cover transition-all duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    priority={flower.id <= 9}
                  />
                  
                  {/* Overlay gradient on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Floating name badge */}
                  <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-all duration-500 transform -translate-x-4 group-hover:translate-x-0">
                    <Badge className="bg-white/90 dark:bg-gray-900/90 text-gray-900 dark:text-white backdrop-blur-sm">
                      Spray Variety
                    </Badge>
                  </div>
                </div>
              </div>

              <CardContent className="p-6">
                <div className="space-y-3">
                  {/* Variety Name */}
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white tracking-wide">
                    {flower.name}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Premium spray carnation with multiple blooms per stem and excellent vase life
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    <span className="text-xs px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 rounded-full">
                      Multi-Bloom
                    </span>
                    <span className="text-xs px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full">
                      High Yield
                    </span>
                    <span className="text-xs px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full">
                      Commercial Grade
                    </span>
                  </div>

                  {/* Action Button */}
                  <Link href={flower.exlink} className="w-full mt-4 py-2 px-4 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-medium rounded-lg transition-all duration-300 transform group-hover:scale-105">
                    View Details
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA Section */}
    
      </div>
    </div>
  )
}

export default SprayCarnationsPage