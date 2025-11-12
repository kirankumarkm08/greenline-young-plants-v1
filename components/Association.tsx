"use client"

import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'

const Associations = () => {
   const associations = [
    {
      id: 1,
      name: "Ball SB",
      logo: "/accociantions/Logo-BallSB.png"
    },
    {
      id: 2,
      name: "Danziger",
      logo: "/accociantions/logo-danziger.png"
    },
    {
      id: 3,
      name: "Florensis",
      logo: "/accociantions/logo-florensis.jpg"
    },
    {
      id: 4,
      name: "Selecta",
      logo: "/accociantions/logo-selecta.svg"
    },
    {
      id: 5,
      name: "RVZ",
      logo: "/accociantions/rvzlogo.svg"
    }
   ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-light text-gray-900 mb-4">trusted Associations</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Trusted partnerships with leading horticultural organizations worldwide
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="overflow-hidden"
        >
          <div className="flex animate-marquee hover:pause-marquee">
            {/* First set of logos */}
            {associations.map((association) => (
              <div
                key={association.id}
                className="flex-shrink-0 flex items-center justify-center p-3 md:p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 mx-3 md:mx-4"
              >
                <Image
                  src={association.logo}
                  alt={`${association.name} logo`}
                  width={120}
                  height={80}
                  className="object-contain transition-all duration-300 w-16 h-12 md:w-24 lg:w-28 md:h-16 lg:h-20"
                  priority={association.id <= 3}
                />
              </div>
            ))}
            {/* Duplicate set for seamless loop */}
            {associations.map((association) => (
              <div
                key={`${association.id}-duplicate`}
                className="flex-shrink-0 flex items-center justify-center p-3 md:p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 mx-3 md:mx-4"
              >
                <Image
                  src={association.logo}
                  alt={`${association.name} logo`}
                  width={120}
                  height={80}
                  className="object-contain transition-all duration-300 w-16 h-12 md:w-24 lg:w-28 md:h-16 lg:h-20"
                />
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Associations