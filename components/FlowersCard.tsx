'use client';

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import { Badge } from './ui/badge';
import Link from 'next/link';

interface FlowerType {
  id?: number;
  name?: string;
  title?: string;
  imgUrl?: string;
  image?: string;
  hoveredImg?: string;
  exlink?: string;
  href?: string;
}

const FlowersCard = ({ flower }: { flower: FlowerType }) => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <div>
         <Card
              className="group overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-white dark:bg-gray-800 border-0"
              onMouseEnter={() => setHoveredCard(flower.id || 0)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-pink-100 to-pink-50 dark:from-gray-700 dark:to-gray-800">
                {/* Image with hover effect */}
                <div className="relative w-full h-full">
                  <Image
                    src={hoveredCard === flower.id && flower.hoveredImg ? flower.hoveredImg : (flower.imgUrl || flower.image || "/placeholder.svg?height=300&width=400")}
                    alt={flower.name || flower.title || "Product image"}
                    fill
                    className="object-cover transition-all duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    priority={false}
                  />
                  
                  {/* Overlay gradient on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Floating name badge */}
                  <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-all duration-500 transform -translate-x-4 group-hover:translate-x-0">
                    <Badge className="bg-white/90 dark:bg-gray-900/90 text-gray-900 dark:text-white backdrop-blur-sm">
                      Premium Variety
                    </Badge>
                  </div>
                </div>
              </div>

              <CardContent className="p-6">
                <div className="space-y-3">
                  {/* Variety Name */}
                  <h3 className="text-2xl capitalize font-bold text-gray-900 dark:text-white tracking-wide">
                    {flower.name || flower.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    High-quality carnation variety with excellent stem strength and vibrant colors
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    <span className="text-xs px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full">
                      Long Lasting
                    </span>
                    <span className="text-xs px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full">
                      Vibrant Colors
                    </span>
                    <span className="text-xs px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 rounded-full">
                      Strong Stems
                    </span>
                  </div>

                  {/* Action Button */}
                  <Link href={flower.exlink || flower.href || "#"} className="block w-full mt-4 py-2 px-4 bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white font-medium rounded-lg transition-all duration-300 transform group-hover:scale-105 text-center">
                    View Details
                  </Link>
                </div>
              </CardContent>
            </Card>
    </div>
  )
}

export default FlowersCard