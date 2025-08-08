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
    <div className="min-h-screen bg-gradient-to-br from-cream-50 via-sage-50 to-dusty-50">
      <Head>
        <title>{`${siteConfig.name} | Premium Event Rentals & Decor`}</title>
        <meta name="description" content={siteConfig.description} />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Navigation />

      <main>
        {/* Hero Section */}
        <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
          <div className="absolute inset-0 bg-gradient-to-br from-sage-600/10 via-blush-600/8 to-dusty-600/10"></div>
          
          {/* Decorative organic shapes */}
          <div className="absolute top-20 right-10 w-64 h-64 bg-gradient-to-br from-sage-200/30 to-cream-200/30 organic-blob sway"></div>
          <div className="absolute bottom-32 left-10 w-48 h-48 bg-gradient-to-br from-blush-200/20 to-dusty-200/30 organic-blob float" style={{animationDelay: '2s'}}></div>
          
          {/* Wedding imagery placeholder */}
          <div className="absolute top-1/4 right-1/4 w-32 h-32 opacity-30 sway" style={{animationDelay: '1s'}}>
            <div className="w-full h-full bg-gradient-to-br from-sage-300 to-sage-400 rounded-full flex items-center justify-center">
              <SparklesIcon className="h-16 w-16 text-sage-600" />
            </div>
          </div>
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={heroInView ? "visible" : "hidden"}
            >
              <motion.h1
                variants={itemVariants}
                className="text-5xl md:text-7xl font-bold mb-6 gradient-text elegant-text"
              >
                Where Dreams
                <br />
                Become Reality
              </motion.h1>
              <motion.p
                variants={itemVariants}
                className="text-xl md:text-2xl text-dusty-700 mb-8 max-w-3xl mx-auto font-light"
              >
                Exquisite wedding rentals and enchanting decor that transform your special day into an unforgettable celebration.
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
                    className="bg-gradient-to-r from-sage-600 to-sage-500 text-cream-50 px-8 py-4 rounded-full font-medium text-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2"
                  >
                    Explore Our Collection
                    <ChevronRightIcon className="h-5 w-5" />
                  </motion.button>
                </Link>
                <Link href="/contact">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="border-2 border-sage-500 text-sage-600 px-8 py-4 rounded-full font-medium text-lg hover:bg-sage-500 hover:text-cream-50 transition-all duration-300"
                  >
                    Start Planning
                  </motion.button>
                </Link>
              </motion.div>
            </motion.div>
          </div>
          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-sage-400 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-sage-400 rounded-full mt-2 animate-pulse"></div>
            </div>
          </div>
        </section>

        {/* Features Section - Free-flowing Design */}
        <section ref={featuresRef} className="py-20 bg-cream-50 relative overflow-hidden">
          <div className="absolute inset-0 leaf-pattern"></div>
          
          {/* Flowing wave SVG background */}
          <div className="absolute inset-0 opacity-20">
            <svg 
              className="w-full h-full" 
              viewBox="0 0 1200 600" 
              preserveAspectRatio="none"
              style={{ transform: 'scale(1.2)' }}
            >
              <motion.path
                d="M0,200 Q300,100 600,200 T1200,200 L1200,600 L0,600 Z"
                fill="url(#waveGradient1)"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 3, ease: "easeInOut" }}
              />
              <motion.path
                d="M0,250 Q400,150 800,250 T1200,250 L1200,600 L0,600 Z"
                fill="url(#waveGradient2)"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 3, delay: 0.5, ease: "easeInOut" }}
              />
              <defs>
                <linearGradient id="waveGradient1" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#a3b2a5" stopOpacity="0.3"/>
                  <stop offset="50%" stopColor="#e2c2c6" stopOpacity="0.2"/>
                  <stop offset="100%" stopColor="#d4a5a8" stopOpacity="0.3"/>
                </linearGradient>
                <linearGradient id="waveGradient2" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#d4a5a8" stopOpacity="0.2"/>
                  <stop offset="50%" stopColor="#a3b2a5" stopOpacity="0.3"/>
                  <stop offset="100%" stopColor="#e2c2c6" stopOpacity="0.2"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={featuresInView ? "visible" : "hidden"}
              className="text-center mb-20"
            >
              <motion.h2
                variants={itemVariants}
                className="text-4xl md:text-5xl font-bold text-dusty-800 mb-4 elegant-text"
              >
                Why Choose Tathastu?
              </motion.h2>
              <motion.p
                variants={itemVariants}
                className="text-xl text-dusty-600 max-w-2xl mx-auto font-light"
              >
                We bring your wedding vision to life with timeless elegance and meticulous attention to detail
              </motion.p>
            </motion.div>

            {/* Free-flowing feature layout */}
            <div className="relative min-h-[500px]">
              {/* Premium Decor - Top Left */}
              <motion.div
                variants={itemVariants}
                initial="hidden"
                animate={featuresInView ? "visible" : "hidden"}
                transition={{ delay: 0.2 }}
                className="absolute top-0 left-0 md:left-[8%] w-80 max-w-full"
              >
                <div className="bg-gradient-to-br from-cream-100 to-sage-50 p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-500 border border-sage-100 transform rotate-[-2deg] hover:rotate-0">
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 bg-gradient-to-r from-sage-500 to-dusty-400 text-cream-50 rounded-2xl flex items-center justify-center mr-4 sway">
                      <SparklesIcon className="h-8 w-8" />
                    </div>
                    <h3 className="text-2xl font-semibold text-dusty-800 elegant-text">Premium Decor</h3>
                  </div>
                  <p className="text-dusty-600 font-light leading-relaxed">Elegant and sophisticated decorations that transform any space into a magical venue.</p>
                </div>
              </motion.div>

              {/* Quality Service - Bottom Left, under Premium Decor */}
              <motion.div
                variants={itemVariants}
                initial="hidden"
                animate={featuresInView ? "visible" : "hidden"}
                transition={{ delay: 0.6 }}
                className="absolute top-[60%] left-0 md:left-[8%] w-80 max-w-full"
              >
                <div className="bg-gradient-to-br from-dusty-50 to-sage-50 p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-500 border border-dusty-100 transform rotate-[-1deg] hover:rotate-0">
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 bg-gradient-to-r from-dusty-500 to-blush-400 text-cream-50 rounded-2xl flex items-center justify-center mr-4 sway" style={{animationDelay: '2s'}}>
                      <StarIcon className="h-8 w-8" />
                    </div>
                    <h3 className="text-2xl font-semibold text-dusty-800 elegant-text">Quality Service</h3>
                  </div>
                  <p className="text-dusty-600 font-light leading-relaxed">Professional setup, timely delivery, and exceptional customer service every time.</p>
                </div>
              </motion.div>

              {/* Personal Touch - Center Right */}
              <motion.div
                variants={itemVariants}
                initial="hidden"
                animate={featuresInView ? "visible" : "hidden"}
                transition={{ delay: 0.4 }}
                className="absolute top-[30%] right-0 md:right-[5%] w-80 max-w-full"
              >
                <div className="bg-gradient-to-br from-blush-50 to-cream-100 p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-500 border border-blush-100 transform rotate-[3deg] hover:rotate-0">
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 bg-gradient-to-r from-blush-500 to-sage-400 text-cream-50 rounded-2xl flex items-center justify-center mr-4 float" style={{animationDelay: '1s'}}>
                      <HeartIcon className="h-8 w-8" />
                    </div>
                    <h3 className="text-2xl font-semibold text-dusty-800 elegant-text">Personal Touch</h3>
                  </div>
                  <p className="text-dusty-600 font-light leading-relaxed">Every event is unique. We work closely with you to bring your vision to life.</p>
                </div>
              </motion.div>

              {/* Decorative flowing elements */}
              <div className="absolute top-[15%] left-[45%] w-24 h-24 bg-gradient-to-br from-sage-200/40 to-blush-200/40 organic-blob sway" style={{animationDelay: '0.5s'}}></div>
              <div className="absolute bottom-[25%] right-[25%] w-16 h-16 bg-gradient-to-br from-dusty-200/40 to-cream-200/40 organic-blob float" style={{animationDelay: '1.5s'}}></div>
              <div className="absolute top-[45%] left-[25%] w-20 h-20 bg-gradient-to-br from-blush-200/30 to-sage-200/30 organic-blob sway" style={{animationDelay: '2.5s'}}></div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section ref={testimonialsRef} className="py-16 bg-gradient-to-br from-sage-100 to-blush-50 relative">
          <div className="absolute top-10 left-10 w-40 h-40 bg-gradient-to-br from-dusty-200/20 to-sage-200/20 organic-blob float"></div>
          <div className="absolute bottom-10 right-10 w-32 h-32 bg-gradient-to-br from-blush-200/30 to-cream-200/30 organic-blob sway" style={{animationDelay: '3s'}}></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={testimonialsInView ? "visible" : "hidden"}
              className="text-center mb-16"
            >
              <motion.h2
                variants={itemVariants}
                className="text-4xl md:text-5xl font-bold text-dusty-800 mb-4 elegant-text"
              >
                Love Stories & Celebrations
              </motion.h2>
              <motion.p
                variants={itemVariants}
                className="text-xl text-dusty-600 font-light"
              >
                Hear from couples who trusted us with their most precious moments
              </motion.p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.name}
                  variants={itemVariants}
                  initial="hidden"
                  animate={testimonialsInView ? "visible" : "hidden"}
                  transition={{ delay: index * 0.2 }}
                  className="bg-cream-50 p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-500 border border-sage-100 relative overflow-hidden"
                >
                  <div className="absolute top-4 right-4 text-sage-300 text-6xl font-serif">"</div>
                  <p className="text-dusty-600 text-lg mb-6 italic font-light relative z-10">"{testimonial.text}"</p>
                  <div className="border-t border-sage-200 pt-4">
                    <h4 className="font-medium text-dusty-800 elegant-text">{testimonial.name}</h4>
                    <p className="text-sage-600 font-light">{testimonial.event}</p>
                  </div>
                </motion.div>
              ))}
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
              className="max-w-4xl mx-auto"
            >
              <h2 className="text-4xl md:text-6xl font-bold mb-6 elegant-text">
                Let's Create Your
                <br className="hidden sm:block" />
                Perfect Moment
              </h2>
              <p className="text-xl md:text-2xl mb-8 opacity-90 font-light">
                Every love story deserves a beautiful beginning.
                Let's design yours together.
              </p>
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-cream-50 text-sage-700 px-10 py-5 rounded-full font-medium text-lg shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-cream-100"
                >
                  Begin Your Journey
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="bg-dusty-800 text-cream-100 py-16 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-sage-800/30 to-dusty-900/50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-3xl font-bold mb-4 elegant-text text-sage-200">Tathastu Events</h3>
              <p className="text-cream-200 mb-4 font-light leading-relaxed">{siteConfig.description}</p>
            </div>
            <div>
              <h4 className="text-lg font-medium mb-4 text-sage-200 elegant-text">Contact Information</h4>
              <p className="text-cream-200 mb-2 font-light">{siteConfig.links.address}</p>
              <p className="text-cream-200 mb-2 font-light">{siteConfig.links.phone}</p>
              <p className="text-cream-200 font-light">{siteConfig.links.email}</p>
            </div>
            <div>
              <h4 className="text-lg font-medium mb-4 text-sage-200 elegant-text">Consultation Hours</h4>
              <p className="text-cream-200 mb-2 font-light">Weekdays: {siteConfig.business.hours.weekdays}</p>
              <p className="text-cream-200 font-light">Weekends: {siteConfig.business.hours.weekends}</p>
            </div>
          </div>
          <div className="border-t border-dusty-600 mt-12 pt-8 text-center text-cream-300">
            <p className="font-light">&copy; 2024 {siteConfig.name}. Crafting beautiful moments with love.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Home