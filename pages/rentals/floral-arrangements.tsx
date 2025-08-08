
import type { NextPage } from 'next'
import Head from 'next/head'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ChevronLeftIcon, SparklesIcon, HeartIcon } from '@heroicons/react/24/outline'
import Navigation from '../../components/Navigation'
import { siteConfig } from '../../lib/siteConfig'

const FloralArrangements: NextPage = () => {
  const [heroRef, heroInView] = useInView({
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

  const floralServices = [
    {
      title: "Bridal Bouquets",
      description: "Custom designed bouquets that perfectly complement your style and dress",
      image: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      features: ["Seasonal Flowers", "Custom Colors", "Silk & Fresh Options", "Matching Accessories"]
    },
    {
      title: "Ceremony Arrangements",
      description: "Stunning floral displays that create a magical ceremony atmosphere",
      image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      features: ["Altar Arrangements", "Aisle Petals", "Arch Decorations", "Unity Candle Arrangements"]
    },
    {
      title: "Reception Centerpieces",
      description: "Elegant table arrangements that spark conversation and admiration",
      image: "https://images.unsplash.com/photo-1478146896981-b80fe463b330?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      features: ["Varied Heights", "Candle Integration", "Seasonal Themes", "Color Coordination"]
    },
    {
      title: "Boutonnières & Corsages",
      description: "Perfect finishing touches for your wedding party and family",
      image: "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      features: ["Matching Bouquet", "Pin & Wrist Options", "Fresh & Silk", "Custom Design"]
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream-50 via-sage-50 to-dusty-50">
      <Head>
        <title>Wedding Floral Arrangements - {siteConfig.name}</title>
        <meta name="description" content="Beautiful wedding floral arrangements including bridal bouquets, ceremony decorations, and reception centerpieces. Custom designs for your perfect day in Langford, BC." />
        <meta name="keywords" content="wedding flowers, bridal bouquets, floral arrangements, ceremony decorations, wedding centerpieces, Langford BC, Vancouver Island" />
        <link rel="canonical" href={`${siteConfig.url}/rentals/floral-arrangements`} />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Navigation />

      <main>
        {/* Hero Section */}
        <section ref={heroRef} className="relative py-32 pt-40 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-sage-600/10 via-blush-600/8 to-dusty-600/10"></div>
          
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1606216794074-735e91aa2c92?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
              alt="Beautiful wedding floral arrangements and bouquets"
              className="w-full h-full object-cover opacity-25"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-cream-50/50 via-transparent to-cream-50/80"></div>
          </div>
          
          <div className="absolute top-20 right-10 w-48 h-48 bg-gradient-to-br from-sage-200/30 to-cream-200/30 organic-blob sway"></div>
          <div className="absolute bottom-32 left-10 w-32 h-32 bg-gradient-to-br from-blush-200/20 to-dusty-200/30 organic-blob float" style={{animationDelay: '2s'}}></div>
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2 text-dusty-600 mb-8"
            >
              <Link href="/rentals" className="hover:text-sage-600 transition-colors duration-300 flex items-center gap-1">
                <ChevronLeftIcon className="w-4 h-4" />
                Back to Rentals
              </Link>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={heroInView ? "visible" : "hidden"}
              className="text-center"
            >
              <motion.h1
                variants={itemVariants}
                className="text-5xl md:text-7xl font-bold mb-8 gradient-text elegant-text"
              >
                Wedding Floral Arrangements
              </motion.h1>
              <motion.p
                variants={itemVariants}
                className="text-xl md:text-2xl text-dusty-700 mb-12 max-w-4xl mx-auto font-light leading-relaxed"
              >
                From breathtaking bridal bouquets to stunning ceremony displays, our floral arrangements 
                add natural beauty and romance to every moment of your special day.
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-24 bg-cream-50 relative">
          <div className="absolute inset-0 leaf-pattern"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-dusty-800 mb-6 elegant-text">
                Our Floral Services
              </h2>
              <p className="text-xl text-dusty-600 max-w-3xl mx-auto font-light">
                Each arrangement is carefully crafted to reflect your unique style and wedding theme
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {floralServices.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  className="bg-gradient-to-br from-cream-100 to-sage-50 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-sage-100 group"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={service.image}
                      alt={`${service.title} wedding flowers`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dusty-800/60 via-transparent to-transparent"></div>
                    <div className="absolute bottom-4 left-6">
                      <h3 className="text-3xl font-bold text-cream-50 elegant-text mb-2">{service.title}</h3>
                    </div>
                  </div>

                  <div className="p-8">
                    <p className="text-dusty-600 text-lg mb-8 font-light leading-relaxed">{service.description}</p>
                    
                    <div className="grid grid-cols-2 gap-4 mb-8">
                      {service.features.map((feature, featureIndex) => (
                        <div key={feature} className="flex items-center">
                          <HeartIcon className="w-4 h-4 text-blush-500 mr-3 flex-shrink-0" />
                          <span className="text-dusty-700 font-light text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <button className="bg-gradient-to-r from-sage-500 to-blush-400 text-cream-50 px-6 py-3 rounded-2xl font-medium elegant-text hover:shadow-lg transition-all duration-300 hover:scale-105">
                      Request Quote
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* API Integration Area */}
        <section className="py-24 bg-gradient-to-br from-sage-50 to-cream-100 relative">
          <div className="absolute inset-0 bg-gradient-to-br from-sage-600/5 to-dusty-600/5"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="bg-cream-100/50 rounded-3xl p-8 border-2 border-dashed border-sage-300">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-dusty-700 mb-4 elegant-text">
                  🌸 Floral Inventory API Integration
                </h3>
                <p className="text-dusty-600 font-light">
                  This section will display your current floral arrangement inventory, pricing, and seasonal availability.
                </p>
              </div>
              
              <div className="text-center">
                <div className="inline-flex items-center gap-2 bg-sage-600 text-cream-50 px-6 py-3 rounded-lg font-medium">
                  <SparklesIcon className="w-5 h-5" />
                  Floral API Integration Point
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="pt-8 pb-20 bg-gradient-to-r from-sage-600 via-dusty-500 to-blush-500 text-cream-50 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-sage-800/20 to-dusty-800/20"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-6xl font-bold mb-8 elegant-text">
                Let's Design Your Perfect Florals
              </h2>
              <p className="text-xl md:text-2xl mb-12 opacity-90 font-light max-w-4xl mx-auto leading-relaxed">
                Every couple's story is unique. Let's create floral arrangements that tell yours beautifully.
              </p>
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-cream-50 text-sage-700 px-10 py-5 rounded-full font-medium text-xl shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-cream-100 elegant-text"
                >
                  Start Planning
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default FloralArrangements
