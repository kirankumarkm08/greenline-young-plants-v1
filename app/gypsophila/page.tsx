import React from 'react'
import { gypsophilla } from '@/constants/gypsophilla'
import FlowersCard from '@/components/FlowersCard'
import GypsophilaHero from '@/components/GypsophilaHero'

const page = () => {
  return (
    <div>
      <GypsophilaHero />
      
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {gypsophilla.map((flower)=>(
            <FlowersCard key={flower.id || flower.name} flower={flower}/>
          ))}
        </div>
      </div>
    </div>
  )
}

export default page