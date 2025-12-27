"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import FlowersCard from "./FlowersCard";
import { motion } from "framer-motion";
const products = [
  {
    title: "Carnation",
    description:
      "Premium quality carnation young plants with vibrant colors and long-lasting blooms.",
    image: "/carnation/AISHA.jpg",
    category: "Flowers",
    href: "/carnation",
  },
  {
    title: "Spray Carnation",
    description:
      "Multi-bloom spray carnations perfect for bouquets and commercial production.",
    image: "/carnation/CHIARA.jpg",
    category: "Flowers",
    href: "/spray-carnations",
  },
  {
    title: "Gypsophila",
    description:
      "Delicate gypsophila plants, ideal for filler flowers and elegant arrangements.",
    image: "/gypsophila.jpg",
    category: "Flowers",
    href: "/gypsophila",
  },
  {
    title: "Orchids",
    description:
      "Exotic orchid varieties for premium floriculture and specialized growing.",
    image: "/orchids.jpg",
    category: "Flowers",
    href: "/orchids",
  },
  {
    title: "Punky Ball",
    description:
      "Green Ball ®Punky is a youthful and rebellious variety. Its disheveled spikes give it an irresistible energy for those who want to take a walk on the wild side. This variety knows no limits and has a higher productivity than others on the market.",
    image: "/funky/img-PunkyBallPP.jpg",
    category: "Flowers",
    href: "/punky-ball",
  },
];

export default function ProductsSection() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-light text-gray-900 mb-4">
            Our Products
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            From vegetables to ornamentals, we provide high-quality young plants
            for every growing need.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {products.map((product, index) => (
            <motion.div
              key={product.href}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <FlowersCard flower={product} />
            </motion.div>
          ))}
        </div>

        {/* <div className="text-center">
          <Button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3">
            View All Products
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div> */}
      </div>
    </section>
  );
}
