
import type { NextPage } from 'next'
import Head from 'next/head'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'

const Rentals: NextPage = () => {
  const [activeCategory, setActiveCategory] = useState('all')
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const categories = [
    { id: 'all', name: 'All Items' },
    { id: 'furniture', name: 'Furniture' },
    { id: 'lighting', name: 'Lighting' },
    { id: 'linens', name: 'Linens' },
    { id: 'decor', name: 'Decor' }
  ]

  const rentalItems = [
    {
      id: 1,
      name: 'Elegant Chiavari Chairs',
      category: 'furniture',
      price: '$8/day',
      image: '/api/placeholder/300/200',
      description: 'Beautiful gold chiavari chairs perfect for weddings and formal events'
    },
    {
      id: 2,
      name: 'Romantic String Lights',
      category: 'lighting',
      price: '$25/day',
      image: '/api/placeholder/300/200',
      description: 'Warm LED string lights to create magical ambiance'
    },
    {
      id: 3,
      name: 'Premium Table Linens',
      category: 'linens',
      price: '$15/day',
      image: '/api/placeholder/300/200',
      description: 'High-quality table linens in various colors and patterns'
    },
    {
      id: 4,
      name: 'Vintage Centerpieces',
      category: 'decor',
      price: '$20/day',
      image: '/api/placeholder/300/200',
      description: 'Handcrafted vintage-style centerpieces for elegant table settings'
    },
    {
      id: 5,
      name: 'Round Reception Tables',
      category: 'furniture',
      price: '$12/day',
      image: '/api/placeholder/300/200',
      description: '60" round tables perfect for guest seating'
    },
    {
      id: 6,
      name: 'Crystal Chandeliers',
      category: 'lighting',
      price: '$75/day',
      image: '/api/placeholder/300/200',
      description: 'Stunning crystal chandeliers for luxury events'
    }
  ]

  const filteredItems = activeCategory === 'all' 
    ? rentalItems 
    : rentalItems.filter(item => item.category === activeCategory)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  }

  return (
    <>
      <Head>
        <title>Event Rentals | Tathastu Event Design & Decor</title>
        <meta name="description" content="Browse our extensive collection of event rentals including furniture, lighting, linens, and decor for your special occasion in Langford, BC." />
      </Head>

      <div className="min-h-screen bg-gray-50 pt-20">
        {/* Hero */}
        <section className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Rentals</h1>
              <p className="text-xl max-w-2xl mx-auto">
                Discover our curated collection of premium event rentals
              </p>
            </motion.div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-8 bg-white shadow-sm sticky top-20 z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map((category) => (
                <motion.button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                    activeCategory === category.id
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {category.name}
                </motion.button>
              ))}
            </div>
          </div>
        </section>

        {/* Rental Items Grid */}
        <section ref={ref} className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredItems.map((item) => (
                <motion.div
                  key={item.id}
                  variants={itemVariants}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
                >
                  <div className="h-48 bg-gradient-to-br from-purple-200 to-pink-200 flex items-center justify-center">
                    <div className="text-gray-500 text-sm">Image Placeholder</div>
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-xl font-bold text-gray-900">{item.name}</h3>
                      <span className="text-lg font-semibold text-purple-600">{item.price}</span>
                    </div>
                    <p className="text-gray-600 mb-4">{item.description}</p>
                    <motion.button
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Request Quote
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
          <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-4">Need Something Custom?</h2>
              <p className="text-xl mb-8">
                We can source or create custom pieces for your unique event
              </p>
              <button className="bg-white text-purple-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors">
                Contact Us Today
              </button>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  )
}

export default Rentals
