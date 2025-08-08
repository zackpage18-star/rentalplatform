
import type { NextPage } from 'next'
import Head from 'next/head'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ChevronRightIcon, SparklesIcon } from '@heroicons/react/24/outline'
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

  const [apiItemsRef, apiItemsInView] = useInView({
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

  const weddingCategories = [
    {
      title: "Floral Arrangements",
      slug: "floral-arrangements",
      description: "Breathtaking fresh and silk floral designs that capture the essence of your love story",
      items: ["Bridal Bouquets", "Ceremony Arrangements", "Centerpieces", "Boutonnières", "Corsages", "Floral Arches"],
      gradient: "from-sage-500 to-blush-400",
      image: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
      featured: true
    },
    {
      title: "Table Settings & Linens",
      slug: "table-settings-linens",
      description: "Elegant table arrangements that create the perfect dining atmosphere for your celebration",
      items: ["Fine China & Glassware", "Luxury Linens", "Charger Plates", "Napkin Designs", "Runner & Overlays", "Candelabras"],
      gradient: "from-dusty-500 to-sage-400",
      image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
      featured: true
    },
    {
      title: "Ceremony Backdrops",
      slug: "ceremony-backdrops",
      description: "Stunning backdrop designs that frame your vows and create picture-perfect moments",
      items: ["Floral Arches", "Fabric Draping", "Wooden Structures", "Greenery Walls", "Crystal Curtains", "Balloon Installations"],
      gradient: "from-blush-500 to-dusty-400",
      image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
      featured: true
    },
    {
      title: "Lighting & Ambiance",
      slug: "lighting-ambiance",
      description: "Magical lighting solutions that transform your venue into an enchanting wonderland",
      items: ["String Lights", "Chandeliers", "Uplighting", "Candles & Lanterns", "Fairy Lights", "LED Installations"],
      gradient: "from-sage-600 to-blush-500",
      image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80"
    },
    {
      title: "Furniture & Seating",
      slug: "furniture-seating",
      description: "Comfortable and stylish furniture pieces that complement your wedding aesthetic",
      items: ["Chiavari Chairs", "Lounge Furniture", "Cocktail Tables", "Dance Floors", "Vintage Pieces", "Outdoor Seating"],
      gradient: "from-dusty-600 to-sage-500",
      image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80"
    },
    {
      title: "Special Occasions",
      slug: "special-occasions",
      description: "Unique decorations for birthdays, anniversaries, and milestone celebrations",
      items: ["Themed Decorations", "Balloon Arrangements", "Custom Signage", "Specialty Lighting", "Entertainment Elements", "Photo Props"],
      gradient: "from-blush-600 to-dusty-500",
      image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80"
    }
  ]

  // Placeholder for API items - this is where you'll integrate your actual API
  const apiItems = [
    {
      id: 1,
      name: "Crystal Chandelier Set",
      category: "Lighting & Ambiance",
      price: 450,
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      availability: "Available"
    },
    {
      id: 2,
      name: "Vintage Gold Charger Plates",
      category: "Table Settings & Linens",
      price: 8,
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      availability: "Available"
    },
    {
      id: 3,
      name: "Rose Gold Floral Arch",
      category: "Ceremony Backdrops",
      price: 650,
      image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      availability: "Booked"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream-50 via-sage-50 to-dusty-50">
      <Head>
        <title>Wedding Rentals & Event Decor - {siteConfig.name}</title>
        <meta name="description" content="Browse our extensive collection of wedding rentals and event decorations. From elegant floral arrangements to stunning lighting, we have everything you need for your perfect day." />
        <meta name="keywords" content="wedding rentals, event decor, floral arrangements, table settings, ceremony backdrops, lighting, Langford BC, Vancouver Island" />
        <link rel="canonical" href={`${siteConfig.url}/rentals`} />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Navigation />

      <main>
        {/* Hero Section */}
        <section ref={heroRef} className="relative py-32 pt-40 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-sage-600/10 via-blush-600/8 to-dusty-600/10"></div>
          
          {/* Hero Background Image */}
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1606800052052-a08af7148866?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
              alt="Elegant wedding table setting with floral arrangements"
              className="w-full h-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-cream-50/50 via-transparent to-cream-50/80"></div>
          </div>
          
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
                className="text-5xl md:text-7xl font-bold mb-8 gradient-text elegant-text"
              >
                Wedding Rental Collection
              </motion.h1>
              <motion.p
                variants={itemVariants}
                className="text-xl md:text-2xl text-dusty-700 mb-12 max-w-4xl mx-auto font-light leading-relaxed"
              >
                Discover our curated selection of premium wedding rentals and decorations.
                Each piece is chosen with love to make your special day absolutely magical.
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Wedding Categories Section */}
        <section ref={categoriesRef} className="py-24 bg-cream-50 relative">
          <div className="absolute inset-0 leaf-pattern"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-dusty-800 mb-6 elegant-text">
                Wedding Decor Categories
              </h2>
              <p className="text-xl text-dusty-600 max-w-3xl mx-auto font-light">
                From intimate ceremonies to grand celebrations, explore our specialized collections designed to bring your wedding vision to life
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 mb-16">
              {weddingCategories.filter(cat => cat.featured).map((category, index) => (
                <motion.div
                  key={category.title}
                  variants={itemVariants}
                  initial="hidden"
                  animate={categoriesInView ? "visible" : "hidden"}
                  transition={{ delay: index * 0.2 }}
                  className="bg-gradient-to-br from-cream-100 to-sage-50 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-sage-100 group"
                >
                  {/* Category Image */}
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={category.image}
                      alt={`${category.title} for weddings`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dusty-800/60 via-transparent to-transparent"></div>
                    <div className="absolute bottom-4 left-6">
                      <h3 className="text-3xl font-bold text-cream-50 elegant-text mb-2">{category.title}</h3>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    <p className="text-dusty-600 text-lg mb-8 font-light leading-relaxed">{category.description}</p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                      {category.items.slice(0, 4).map((item, itemIndex) => (
                        <div key={item} className="flex items-center">
                          <SparklesIcon className="w-4 h-4 text-sage-500 mr-3 flex-shrink-0" />
                          <span className="text-dusty-700 font-light">{item}</span>
                        </div>
                      ))}
                    </div>

                    <Link href={`/rentals/${category.slug}`}>
                      <div className={`bg-gradient-to-r ${category.gradient} p-6 rounded-2xl cursor-pointer hover:shadow-lg transition-shadow duration-300`}>
                        <button className="text-cream-50 font-medium elegant-text text-lg transition-all duration-300 hover:scale-105 inline-flex items-center gap-2">
                          Explore {category.title}
                          <ChevronRightIcon className="w-5 h-5" />
                        </button>
                      </div>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Additional Categories Grid */}
            <div className="grid md:grid-cols-2 gap-8">
              {weddingCategories.filter(cat => !cat.featured).map((category, index) => (
                <motion.div
                  key={category.title}
                  variants={itemVariants}
                  initial="hidden"
                  animate={categoriesInView ? "visible" : "hidden"}
                  transition={{ delay: (index + 3) * 0.2 }}
                  className="bg-gradient-to-br from-cream-100 to-sage-50 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 overflow-hidden border border-sage-100 group"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={category.image}
                      alt={`${category.title} for weddings`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dusty-800/60 via-transparent to-transparent"></div>
                    <div className="absolute bottom-4 left-4">
                      <h3 className="text-2xl font-bold text-cream-50 elegant-text">{category.title}</h3>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-dusty-600 mb-6 font-light">{category.description}</p>
                    <Link href={`/rentals/${category.slug}`}>
                      <button className={`bg-gradient-to-r ${category.gradient} text-cream-50 px-6 py-3 rounded-xl font-medium elegant-text hover:shadow-lg transition-all duration-300 hover:scale-105 inline-flex items-center gap-2`}>
                        View Collection
                        <ChevronRightIcon className="w-4 h-4" />
                      </button>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* API Items Display Section */}
        <section ref={apiItemsRef} className="py-24 bg-gradient-to-br from-sage-50 to-cream-100 relative">
          <div className="absolute inset-0 bg-gradient-to-br from-sage-600/5 to-dusty-600/5"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-dusty-800 mb-6 elegant-text">
                Featured Rental Items
              </h2>
              <p className="text-xl text-dusty-600 max-w-3xl mx-auto font-light">
                Browse our current inventory of premium wedding decor and rental items
              </p>
            </div>

            {/* API Integration Area */}
            <div className="bg-cream-100/50 rounded-3xl p-8 mb-12 border-2 border-dashed border-sage-300">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-dusty-700 mb-4 elegant-text">
                  🔌 API Integration Ready
                </h3>
                <p className="text-dusty-600 font-light">
                  This section is ready for your inventory API integration. Replace the placeholder items below with your actual rental inventory.
                </p>
              </div>
              
              {/* Placeholder API Items Grid */}
              <div className="grid md:grid-cols-3 gap-8">
                {apiItems.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={apiItemsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.8, delay: index * 0.2 }}
                    className="bg-cream-50 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                      <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-sm font-medium ${
                        item.availability === 'Available' 
                          ? 'bg-green-500 text-white' 
                          : 'bg-red-500 text-white'
                      }`}>
                        {item.availability}
                      </div>
                    </div>
                    <div className="p-6">
                      <h4 className="text-xl font-bold text-dusty-800 mb-2 elegant-text">{item.name}</h4>
                      <p className="text-sage-600 text-sm mb-4">{item.category}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-2xl font-bold text-dusty-800">${item.price}</span>
                        <button className="bg-sage-600 text-cream-50 px-4 py-2 rounded-lg hover:bg-sage-700 transition-colors duration-300">
                          View Details
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* API Integration Instructions */}
            <div className="bg-gradient-to-r from-sage-600/10 to-dusty-600/10 rounded-2xl p-8 text-center">
              <h3 className="text-2xl font-bold text-dusty-800 mb-4 elegant-text">
                Ready for Your Inventory System
              </h3>
              <p className="text-dusty-600 mb-6 font-light max-w-2xl mx-auto">
                This section is designed to seamlessly integrate with your rental inventory API. 
                Simply replace the placeholder data with your actual items, pricing, and availability.
              </p>
              <div className="inline-flex items-center gap-2 bg-sage-600 text-cream-50 px-6 py-3 rounded-lg font-medium">
                <SparklesIcon className="w-5 h-5" />
                API Integration Point
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="pt-8 pb-20 bg-gradient-to-r from-sage-600 via-dusty-500 to-blush-500 text-cream-50 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-sage-800/20 to-dusty-800/20"></div>
          <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-cream-200/10 organic-blob sway"></div>
          <div className="absolute bottom-1/4 left-1/4 w-48 h-48 bg-sage-200/10 organic-blob float" style={{animationDelay: '2s'}}></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-6xl font-bold mb-8 elegant-text">
                Can't Find What You Need?
              </h2>
              <p className="text-xl md:text-2xl mb-12 opacity-90 font-light max-w-4xl mx-auto leading-relaxed">
                Every wedding is unique, and we're here to make your vision come to life.
                Let's create something beautiful together.
              </p>
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-cream-50 text-sage-700 px-10 py-5 rounded-full font-medium text-xl shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-cream-100 elegant-text"
                >
                  Request Custom Quote
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default Rentals
