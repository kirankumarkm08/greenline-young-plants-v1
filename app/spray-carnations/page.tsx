"use client"

import React, { useState } from 'react'
import Image from 'next/image'
import { spraycarnations } from '@/constants/spraycarnations'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import FlowersCard from '@/components/FlowersCard'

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
          <FlowersCard flower={flower}/>
          ))}
        </div>

        {/* Bottom CTA Section */}
    
      </div>
    </div>
  )
}

export default SprayCarnationsPage