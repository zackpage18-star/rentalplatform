
import type { NextPage } from 'next'
import Head from 'next/head'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Navigation from '../components/Navigation'
import { siteConfig } from '../lib/siteConfig'

const Rentals: NextPage = () => {
  const [heroRef, heroInView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

  const [categoriesRef, categoriesInView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  }

  const categories = [
    {
      title: "Wedding Decor",
      description: "Elegant centerpieces, backdrops, and decorative elements for your special day",
      items: ["Floral Arrangements", "Table Settings", "Backdrop Designs", "Lighting", "Linens"]
    },
    {
      title: "Party Rentals",
      description: "Everything you need for memorable celebrations and gatherings",
      items: ["Tables & Chairs", "Tents & Canopies", "Sound Systems", "Dance Floors", "Photo Booths"]
    },
    {
      title: "Corporate Events",
      description: "Professional setups for business meetings and corporate functions",
      items: ["Presentation Equipment", "Conference Tables", "Professional Lighting", "Staging", "Branding Elements"]
    },
    {
      title: "Special Occasions",
      description: "Unique decorations for birthdays, anniversaries, and milestone celebrations",
      items: ["Themed Decorations", "Balloon Arrangements", "Custom Signage", "Specialty Lighting", "Entertainment"]
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50">
      <Head>
        <title>Rentals - {siteConfig.name}</title>
        <meta name="description" content="Browse our extensive collection of event rentals and decorations. From weddings to corporate events, we have everything you need." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Navigation />

      <main>
        {/* Hero Section */}
        <section ref={heroRef} className="relative py-24 pt-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 via-pink-600/10 to-indigo-600/10"></div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={heroInView ? "visible" : "hidden"}
            >
              <motion.h1
                variants={itemVariants}
                className="text-5xl md:text-6xl font-bold mb-6 gradient-text"
              >
                Our Rental Collection
              </motion.h1>
              <motion.p
                variants={itemVariants}
                className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto"
              >
                Discover our extensive range of premium event rentals and decorations.
                Perfect for any occasion, any size.
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Categories Section */}
        <section ref={categoriesRef} className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8">
              {categories.map((category, index) => (
                <motion.div
                  key={category.title}
                  variants={itemVariants}
                  initial="hidden"
                  animate={categoriesInView ? "visible" : "hidden"}
                  transition={{ delay: index * 0.2 }}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
                >
                  <div className="p-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{category.title}</h3>
                    <p className="text-gray-600 text-lg mb-6">{category.description}</p>
                    <div className="space-y-2">
                      {category.items.map((item, itemIndex) => (
                        <div key={item} className="flex items-center">
                          <div className="w-2 h-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full mr-3"></div>
                          <span className="text-gray-700">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-6">
                    <button className="text-white font-semibold hover:underline">
                      View Collection →
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Need Something Specific?
              </h2>
              <p className="text-xl mb-8 opacity-90">
                Can't find what you're looking for? Let's create a custom solution for your event.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-purple-600 px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Request Custom Quote
              </motion.button>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default Rentals
