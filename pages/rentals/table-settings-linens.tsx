
import type { NextPage } from 'next'
import Head from 'next/head'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ChevronLeftIcon, SparklesIcon, StarIcon } from '@heroicons/react/24/outline'
import Navigation from '../../components/Navigation'
import { siteConfig } from '../../lib/siteConfig'

const TableSettingsLinens: NextPage = () => {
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

  const tableServices = [
    {
      title: "Fine China & Glassware",
      description: "Elegant dining sets that elevate your reception to fine dining excellence",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      features: ["Vintage Collections", "Modern Designs", "Gold Rimmed Options", "Complete Place Settings"]
    },
    {
      title: "Luxury Linens",
      description: "Premium tablecloths, runners, and napkins in beautiful textures and colors",
      image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      features: ["Silk & Satin", "Lace Overlays", "Custom Colors", "Various Sizes"]
    },
    {
      title: "Charger Plates & Accents",
      description: "Stunning charger plates and decorative elements that add sophistication",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      features: ["Gold & Silver", "Glass & Crystal", "Vintage Styles", "Modern Designs"]
    },
    {
      title: "Candelabras & Lighting",
      description: "Romantic lighting solutions that create intimate dining atmospheres",
      image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      features: ["Crystal Candelabras", "LED Candles", "Floating Candles", "Hurricane Lamps"]
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream-50 via-sage-50 to-dusty-50">
      <Head>
        <title>Wedding Table Settings & Linens - {siteConfig.name}</title>
        <meta name="description" content="Elegant wedding table settings, fine china, luxury linens, and charger plates. Create the perfect dining experience for your reception in Langford, BC." />
        <meta name="keywords" content="wedding table settings, luxury linens, fine china, charger plates, wedding reception, table decor, Langford BC, Vancouver Island" />
        <link rel="canonical" href={`${siteConfig.url}/rentals/table-settings-linens`} />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Navigation />

      <main>
        {/* Hero Section */}
        <section ref={heroRef} className="relative py-32 pt-40 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-dusty-600/10 via-sage-600/8 to-blush-600/10"></div>
          
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
              alt="Elegant wedding table settings with fine china and linens"
              className="w-full h-full object-cover opacity-25"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-cream-50/50 via-transparent to-cream-50/80"></div>
          </div>
          
          <div className="absolute top-20 right-10 w-48 h-48 bg-gradient-to-br from-dusty-200/30 to-cream-200/30 organic-blob sway"></div>
          <div className="absolute bottom-32 left-10 w-32 h-32 bg-gradient-to-br from-sage-200/20 to-blush-200/30 organic-blob float" style={{animationDelay: '2s'}}></div>
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
                Table Settings & Linens
              </motion.h1>
              <motion.p
                variants={itemVariants}
                className="text-xl md:text-2xl text-dusty-700 mb-12 max-w-4xl mx-auto font-light leading-relaxed"
              >
                Transform your reception into an elegant dining experience with our curated collection 
                of fine china, luxury linens, and sophisticated table accessories.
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
                Our Table Collection
              </h2>
              <p className="text-xl text-dusty-600 max-w-3xl mx-auto font-light">
                Every detail matters when creating the perfect dining atmosphere for your celebration
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {tableServices.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  className="bg-gradient-to-br from-cream-100 to-dusty-50 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-dusty-100 group"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={service.image}
                      alt={`${service.title} for wedding receptions`}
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
                          <StarIcon className="w-4 h-4 text-dusty-500 mr-3 flex-shrink-0" />
                          <span className="text-dusty-700 font-light text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <button className="bg-gradient-to-r from-dusty-500 to-sage-400 text-cream-50 px-6 py-3 rounded-2xl font-medium elegant-text hover:shadow-lg transition-all duration-300 hover:scale-105">
                      View Collection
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
            <div className="bg-cream-100/50 rounded-3xl p-8 border-2 border-dashed border-dusty-300">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-dusty-700 mb-4 elegant-text">
                  🍽️ Table Settings API Integration
                </h3>
                <p className="text-dusty-600 font-light">
                  Display your complete inventory of table settings, linens, and dining accessories with real-time availability.
                </p>
              </div>
              
              <div className="text-center">
                <div className="inline-flex items-center gap-2 bg-dusty-600 text-cream-50 px-6 py-3 rounded-lg font-medium">
                  <SparklesIcon className="w-5 h-5" />
                  Table Settings API Integration Point
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="pt-8 pb-20 bg-gradient-to-r from-dusty-600 via-sage-500 to-blush-500 text-cream-50 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-dusty-800/20 to-sage-800/20"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-6xl font-bold mb-8 elegant-text">
                Create Your Perfect Table Setting
              </h2>
              <p className="text-xl md:text-2xl mb-12 opacity-90 font-light max-w-4xl mx-auto leading-relaxed">
                Let's design a dining experience that reflects your style and makes your guests feel truly special.
              </p>
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-cream-50 text-dusty-700 px-10 py-5 rounded-full font-medium text-xl shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-cream-100 elegant-text"
                >
                  Design My Tables
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default TableSettingsLinens
