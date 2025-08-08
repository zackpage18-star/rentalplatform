
import type { NextPage } from 'next'
import Head from 'next/head'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ChevronRightIcon, SparklesIcon, HeartIcon, StarIcon } from '@heroicons/react/24/solid'
import Link from 'next/link'

const Home: NextPage = () => {
  const [heroRef, heroInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [featuresRef, featuresInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [servicesRef, servicesInView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  }

  const floatingVariants = {
    floating: {
      y: [-10, 10, -10],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  }

  return (
    <>
      <Head>
        <title>Tathastu Event Design & Decor | Premium Event Rentals in Langford, BC</title>
        <meta name="description" content="Transform your special events with Tathastu Event Design & Decor. Premium event rentals, wedding decor, and party supplies in Langford, BC, Canada." />
        <meta name="keywords" content="event rental, wedding decor, party supplies, Langford BC, event design, decoration rental" />
        <meta property="og:title" content="Tathastu Event Design & Decor | Premium Event Rentals" />
        <meta property="og:description" content="Transform your special events with premium rental services in Langford, BC" />
        <meta property="og:image" content="/og-image.jpg" />
        <meta property="og:url" content="https://tathastu-events.com" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50">
        {/* Navigation */}
        <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"
              >
                Tathastu Events
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="hidden md:flex space-x-8"
              >
                <Link href="/" className="text-gray-700 hover:text-purple-600 transition-colors">Home</Link>
                <Link href="/rentals" className="text-gray-700 hover:text-purple-600 transition-colors">Rentals</Link>
                <Link href="/about" className="text-gray-700 hover:text-purple-600 transition-colors">About</Link>
                <Link href="/contact" className="text-gray-700 hover:text-purple-600 transition-colors">Contact</Link>
              </motion.div>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section ref={heroRef} className="pt-24 pb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={heroInView ? "visible" : "hidden"}
              className="text-center"
            >
              <motion.div variants={itemVariants} className="relative">
                <motion.div
                  variants={floatingVariants}
                  animate="floating"
                  className="absolute -top-8 left-1/2 transform -translate-x-1/2"
                >
                  <SparklesIcon className="w-12 h-12 text-yellow-400" />
                </motion.div>
                <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
                  Transform Your
                  <span className="block bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 bg-clip-text text-transparent">
                    Special Moments
                  </span>
                </h1>
              </motion.div>
              
              <motion.p
                variants={itemVariants}
                className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto"
              >
                Premium event design and decor rentals in Langford, BC. From intimate gatherings to grand celebrations.
              </motion.p>
              
              <motion.div
                variants={itemVariants}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <Link
                  href="/rentals"
                  className="group bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  Explore Rentals
                  <ChevronRightIcon className="w-5 h-5 inline ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/contact"
                  className="border-2 border-purple-600 text-purple-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-purple-600 hover:text-white transition-all duration-300"
                >
                  Get Quote
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section ref={featuresRef} className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={featuresInView ? "visible" : "hidden"}
              className="text-center mb-16"
            >
              <motion.h2
                variants={itemVariants}
                className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
              >
                Why Choose Tathastu?
              </motion.h2>
              <motion.p
                variants={itemVariants}
                className="text-xl text-gray-600 max-w-2xl mx-auto"
              >
                We bring your vision to life with exceptional service and stunning decor
              </motion.p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={featuresInView ? "visible" : "hidden"}
              className="grid md:grid-cols-3 gap-8"
            >
              <motion.div
                variants={itemVariants}
                className="group p-8 rounded-2xl bg-gradient-to-br from-purple-50 to-pink-50 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <motion.div
                  className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300"
                >
                  <HeartIcon className="w-8 h-8 text-white" />
                </motion.div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Personalized Service</h3>
                <p className="text-gray-600 text-center">Every event is unique. We work closely with you to bring your vision to life.</p>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="group p-8 rounded-2xl bg-gradient-to-br from-indigo-50 to-purple-50 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <motion.div
                  className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300"
                >
                  <StarIcon className="w-8 h-8 text-white" />
                </motion.div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Premium Quality</h3>
                <p className="text-gray-600 text-center">Top-tier decor and equipment that makes your event unforgettable.</p>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="group p-8 rounded-2xl bg-gradient-to-br from-pink-50 to-indigo-50 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <motion.div
                  className="w-16 h-16 bg-gradient-to-r from-pink-500 to-indigo-500 rounded-xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300"
                >
                  <SparklesIcon className="w-8 h-8 text-white" />
                </motion.div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Full Service</h3>
                <p className="text-gray-600 text-center">From design consultation to setup and breakdown - we handle it all.</p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Services Preview */}
        <section ref={servicesRef} className="py-16 bg-gradient-to-r from-purple-600 to-pink-600">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={servicesInView ? "visible" : "hidden"}
              className="text-center text-white"
            >
              <motion.h2
                variants={itemVariants}
                className="text-4xl md:text-5xl font-bold mb-8"
              >
                Perfect for Every Occasion
              </motion.h2>
              <motion.div
                variants={containerVariants}
                className="grid md:grid-cols-4 gap-6 mt-12"
              >
                {['Weddings', 'Corporate Events', 'Birthday Parties', 'Baby Showers'].map((service, index) => (
                  <motion.div
                    key={service}
                    variants={itemVariants}
                    className="bg-white/20 backdrop-blur-sm rounded-xl p-6 hover:bg-white/30 transition-all duration-300 transform hover:scale-105"
                  >
                    <h3 className="text-xl font-semibold mb-2">{service}</h3>
                    <p className="text-white/80">Beautiful decor and rentals</p>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Ready to Create Magic?
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Located in beautiful Langford, BC - Serving Vancouver Island
              </p>
              <Link
                href="/contact"
                className="inline-block bg-gradient-to-r from-purple-600 to-pink-600 text-white px-10 py-4 rounded-full text-lg font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                Start Planning Today
              </Link>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  )
}

export default Home
