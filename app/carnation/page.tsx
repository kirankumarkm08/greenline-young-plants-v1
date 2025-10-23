"use client"

import React, { useState } from 'react'
import { carnation } from '@/constants/carnation'
import { Badge } from '@/components/ui/badge'
import FlowersCard from '@/components/FlowersCard'

const CarnationPage = () => {
 

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-12">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Carnation Collection
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Explore our premium carnation varieties, carefully cultivated for exceptional quality, 
            vibrant colors, and long-lasting blooms. Perfect for commercial growers and florists.
          </p>
          {/* <div className="flex justify-center gap-1 mt-6">
            <Badge variant="secondary" className="px-4 py-2 text-sm">
              Premium Quality
            </Badge>
            <Badge variant="secondary" className="px-4 py-2 text-sm">
              Disease Resistant
            </Badge>
            <Badge variant="secondary" className="px-4 py-2 text-sm">
              Long Vase Life
            </Badge>
          </div> */}
        </div>

        {/* Carnation Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {carnation.map((flower) => (
          <FlowersCard flower={flower}/>
          ))}
        </div>

        {/* Bottom CTA Section */}
    
      </div>
    </div>
  )
}

export default CarnationPage