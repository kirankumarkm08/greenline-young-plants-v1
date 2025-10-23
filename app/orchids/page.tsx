"use client"

import React from 'react'
import { orchids } from '@/constants/orchids'
import { Badge } from '@/components/ui/badge'
import FlowersCard from '@/components/FlowersCard'

const OrchidsPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 via-white to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-12">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Orchids Collection
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Discover our exquisite orchid varieties, featuring premium Sonia Red and Sonia White.
            Perfect for select cut flower operations with exceptional beauty and longevity.
          </p>
          {/* <div className="flex justify-center gap-3 mt-6">
            <Badge variant="secondary" className="px-4 py-2 text-sm">
              Select Cut Flowers
            </Badge>
            <Badge variant="secondary" className="px-4 py-2 text-sm">
              Premium Quality
            </Badge>
            <Badge variant="secondary" className="px-4 py-2 text-sm">
              Exotic Beauty
            </Badge>
          </div> */}
        </div>

        {/* Orchids Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {orchids.map((flower) => (
            <FlowersCard key={flower.id} flower={flower}/>
          ))}
        </div>
      </div>
    </div>
  )
}

export default OrchidsPage