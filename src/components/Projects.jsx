import React from 'react'
import { motion } from 'framer-motion'
import pp1 from "../assets/p1.jpg";
import pp2 from "../assets/p2.jpg";
import pp3 from "../assets/p3.jpg";
import pp4 from "../assets/p4.jpg";
import pp5 from "../assets/p5.jpg";
import pp6 from "../assets/p6.jpg";

const dummy = [
  { title: 'Kitchen', img: pp1 },
  { title: 'Bathroom', img: pp2 },
  { title: 'Living Room', img: pp3 },
  { title: 'Bedroom', img: pp4 },
  { title: 'Furniture', img: pp5 },
  { title: 'Renovation', img: pp6 },
]

export default function Projects(){
  return (
    <section id="projects" className="container mx-auto px-6 py-14">
      <h3 className="text-2xl font-display text-tealDark mb-6">
        Our Latest <span className="text-gray-600">Products</span>
      </h3>

      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {dummy.map((d, i) => (
          <motion.figure
            key={i}
            initial={{ scale: 0.98, opacity: 0.9 }}
            whileHover={{ scale: 1.03, y: -6 }}
            transition={{ type: 'spring', stiffness: 200 }}
            className="rounded overflow-hidden card-anim bg-white"
          >
            <img 
              src={d.img} 
              alt={d.title} 
              className="w-full h-48 object-cover"
            />
            <figcaption className="p-4">
              <h4 className="font-semibold text-tealDark">{d.title}</h4>
              <p className="text-sm text-gray-600 mt-2">12 Projects</p>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  )
}
