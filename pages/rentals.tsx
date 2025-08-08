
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
      items: ["Floral Arrangements", "Table Settings", "Backdrop Designs", "Lighting", "Linens"],
      gradient: "from-sage-500 to-blush-400"
    },
    {
      title: "Party Rentals",
      description: "Everything you need for memorable celebrations and gatherings",
      items: ["Tables & Chairs", "Tents & Canopies", "Sound Systems", "Dance Floors", "Photo Booths"],
      gradient: "from-dusty-500 to-sage-400"
    },
    {
      title: "Corporate Events",
      description: "Professional setups for business meetings and corporate functions",
      items: ["Presentation Equipment", "Conference Tables", "Professional Lighting", "Staging", "Branding Elements"],
      gradient: "from-blush-500 to-dusty-400"
    },
    {
      title: "Special Occasions",
      description: "Unique decorations for birthdays, anniversaries, and milestone celebrations",
      items: ["Themed Decorations", "Balloon Arrangements", "Custom Signage", "Specialty Lighting", "Entertainment"],
      gradient: "from-sage-600 to-blush-500"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream-50 via-sage-50 to-dusty-50">
      <Head>
        <title>Rentals - {siteConfig.name}</title>
        <meta name="description" content="Browse our extensive collection of event rentals and decorations. From weddings to corporate events, we have everything you need." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Navigation />

      <main>
        {/* Hero Section */}
        <section ref={heroRef} className="relative py-24 pt-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-sage-600/10 via-blush-600/8 to-dusty-600/10"></div>
          <div className="absolute top-20 right-10 w-48 h-48 bg-gradient-to-br from-sage-200/30 to-cream-200/30 organic-blob sway"></div>
          <div className="absolute bottom-32 left-10 w-32 h-32 bg-gradient-to-br from-blush-200/20 to-dusty-200/30 organic-blob float" style={{animationDelay: '2s'}}></div>
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={heroInView ? "visible" : "hidden"}
            >
              <motion.h1
                variants={itemVariants}
                className="text-5xl md:text-6xl font-bold mb-6 gradient-text elegant-text"
              >
                Our Rental Collection
              </motion.h1>
              <motion.p
                variants={itemVariants}
                className="text-xl md:text-2xl text-dusty-700 mb-8 max-w-3xl mx-auto font-light"
              >
                Discover our extensive range of premium event rentals and decorations.
                Perfect for any occasion, any size.
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Categories Section */}
        <section ref={categoriesRef} className="py-16 bg-cream-50 relative">
          <div className="absolute inset-0 leaf-pattern"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid md:grid-cols-2 gap-8">
              {categories.map((category, index) => (
                <motion.div
                  key={category.title}
                  variants={itemVariants}
                  initial="hidden"
                  animate={categoriesInView ? "visible" : "hidden"}
                  transition={{ delay: index * 0.2 }}
                  className="bg-gradient-to-br from-cream-100 to-sage-50 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-500 overflow-hidden border border-sage-100"
                >
                  <div className="p-8">
                    <h3 className="text-2xl font-bold text-dusty-800 mb-4 elegant-text">{category.title}</h3>
                    <p className="text-dusty-600 text-lg mb-6 font-light leading-relaxed">{category.description}</p>
                    <div className="space-y-3">
                      {category.items.map((item, itemIndex) => (
                        <div key={item} className="flex items-center">
                          <div className="w-2 h-2 bg-gradient-to-r from-sage-500 to-dusty-400 rounded-full mr-3"></div>
                          <span className="text-dusty-700 font-light">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className={`bg-gradient-to-r ${category.gradient} p-6`}>
                    <button className="text-cream-50 font-medium hover:underline elegant-text">
                      View Collection →
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-sage-600 via-dusty-500 to-blush-500 text-cream-50 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-sage-800/20 to-dusty-800/20"></div>
          <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-cream-200/10 organic-blob sway"></div>
          <div className="absolute bottom-1/4 left-1/4 w-48 h-48 bg-sage-200/10 organic-blob float" style={{animationDelay: '2s'}}></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 elegant-text">
                Need Something Specific?
              </h2>
              <p className="text-xl mb-8 opacity-90 font-light">
                Can't find what you're looking for? Let's create a custom solution for your event.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-cream-50 text-sage-700 px-8 py-4 rounded-full font-medium text-lg shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-cream-100"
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
