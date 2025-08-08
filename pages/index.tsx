import type { NextPage } from 'next'
import Head from 'next/head'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ChevronRightIcon, SparklesIcon, HeartIcon, StarIcon } from '@heroicons/react/24/solid'
import Link from 'next/link'
import Navigation from '../components/Navigation'
import { siteConfig } from '../lib/siteConfig'

const Home: NextPage = () => {
  const [heroRef, heroInView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

  const [featuresRef, featuresInView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

  const [testimonialsRef, testimonialsInView] = useInView({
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

  const features = [
    {
      icon: <SparklesIcon className="h-8 w-8" />,
      title: "Premium Decor",
      description: "Elegant and sophisticated decorations that transform any space into a magical venue."
    },
    {
      icon: <HeartIcon className="h-8 w-8" />,
      title: "Personal Touch",
      description: "Every event is unique. We work closely with you to bring your vision to life."
    },
    {
      icon: <StarIcon className="h-8 w-8" />,
      title: "Quality Service",
      description: "Professional setup, timely delivery, and exceptional customer service every time."
    }
  ]

  const testimonials = [
    {
      name: "Sarah Johnson",
      event: "Wedding Reception",
      text: "Tathastu made our wedding absolutely magical. The attention to detail was incredible!"
    },
    {
      name: "Mike Chen",
      event: "Corporate Event",
      text: "Professional, creative, and reliable. They exceeded all our expectations."
    },
    {
      name: "Emily Davis",
      event: "Birthday Party",
      text: "The decorations were stunning and the setup was flawless. Highly recommend!"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50">
      <Head>
        <title>{`${siteConfig.name} | Premium Event Rentals & Decor`}</title>
        <meta name="description" content={siteConfig.description} />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Navigation />

      <main>
        {/* Hero Section */}
        <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-pink-600/20 to-indigo-600/20"></div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={heroInView ? "visible" : "hidden"}
            >
              <motion.h1
                variants={itemVariants}
                className="text-5xl md:text-7xl font-bold mb-6 gradient-text"
              >
                Transform Your
                <br />
                Special Moments
              </motion.h1>
              <motion.p
                variants={itemVariants}
                className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto"
              >
                Premium event rentals and stunning decor that bring your vision to life.
                Serving Langford, Victoria, and Vancouver Island.
              </motion.p>
              <motion.div
                variants={itemVariants}
                className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              >
                <Link href="/rentals">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2"
                  >
                    View Our Rentals
                    <ChevronRightIcon className="h-5 w-5" />
                  </motion.button>
                </Link>
                <Link href="/contact">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="border-2 border-purple-600 text-purple-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-purple-600 hover:text-white transition-all duration-300"
                  >
                    Get Quote
                  </motion.button>
                </Link>
              </motion.div>
            </motion.div>
          </div>
          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-purple-600 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-purple-600 rounded-full mt-2 animate-pulse"></div>
            </div>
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

            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  variants={itemVariants}
                  initial="hidden"
                  animate={featuresInView ? "visible" : "hidden"}
                  transition={{ delay: index * 0.2 }}
                  className="text-center p-8 rounded-2xl bg-gradient-to-br from-purple-50 to-pink-50 hover:shadow-lg transition-all duration-300"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full mb-6">
                    {feature.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                  <p className="text-gray-600 text-lg">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section ref={testimonialsRef} className="py-16 bg-gradient-to-r from-purple-100 to-pink-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={testimonialsInView ? "visible" : "hidden"}
              className="text-center mb-16"
            >
              <motion.h2
                variants={itemVariants}
                className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
              >
                What Our Clients Say
              </motion.h2>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.name}
                  variants={itemVariants}
                  initial="hidden"
                  animate={testimonialsInView ? "visible" : "hidden"}
                  transition={{ delay: index * 0.2 }}
                  className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <p className="text-gray-600 text-lg mb-6 italic">"{testimonial.text}"</p>
                  <div className="border-t pt-4">
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-purple-600">{testimonial.event}</p>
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
              className="max-w-3xl mx-auto"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Ready to Create Something Amazing?
              </h2>
              <p className="text-xl mb-8 opacity-90">
                Let's discuss your event and bring your vision to life
              </p>
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-purple-600 px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Start Planning Your Event
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4 gradient-text">Tathastu Events</h3>
              <p className="text-gray-400 mb-4">{siteConfig.description}</p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
              <p className="text-gray-400 mb-2">{siteConfig.links.address}</p>
              <p className="text-gray-400 mb-2">{siteConfig.links.phone}</p>
              <p className="text-gray-400">{siteConfig.links.email}</p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Business Hours</h4>
              <p className="text-gray-400 mb-2">Weekdays: {siteConfig.business.hours.weekdays}</p>
              <p className="text-gray-400">Weekends: {siteConfig.business.hours.weekends}</p>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 {siteConfig.name}. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Home