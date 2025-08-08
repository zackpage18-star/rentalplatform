import type { NextPage } from 'next'
import Head from 'next/head'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { HeartIcon, StarIcon, UsersIcon, SparklesIcon } from '@heroicons/react/24/solid'
import Navigation from '../components/Navigation'
import { siteConfig } from '../lib/siteConfig'

const About: NextPage = () => {
  const [heroRef, heroInView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

  const [storyRef, storyInView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

  const [valuesRef, valuesInView] = useInView({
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

  const values = [
    {
      icon: <HeartIcon className="h-8 w-8" />,
      title: "Passion for Perfection",
      description: "Every detail matters to us. We pour our heart into creating magical moments that last a lifetime."
    },
    {
      icon: <StarIcon className="h-8 w-8" />,
      title: "Quality First",
      description: "We source only the finest materials and decorations to ensure your event looks absolutely stunning."
    },
    {
      icon: <UsersIcon className="h-8 w-8" />,
      title: "Client-Centered",
      description: "Your vision is our mission. We listen, understand, and deliver exactly what you've dreamed of."
    },
    {
      icon: <SparklesIcon className="h-8 w-8" />,
      title: "Creative Excellence",
      description: "Innovation meets tradition. We bring fresh ideas while honoring timeless elegance."
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50">
      <Head>
        <title>About Us - {siteConfig.name}</title>
        <meta name="description" content="Learn about Tathastu Event Design & Decor and our passion for creating unforgettable events in Langford, BC." />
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
                Our Story
              </motion.h1>
              <motion.p
                variants={itemVariants}
                className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto"
              >
                Crafting beautiful moments and unforgettable experiences
                in Langford and throughout Vancouver Island.
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Story Section */}
        <section ref={storyRef} className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate={storyInView ? "visible" : "hidden"}
              >
                <motion.h2
                  variants={itemVariants}
                  className="text-4xl font-bold text-gray-900 mb-6"
                >
                  Welcome to Tathastu Event Design & Decor
                </motion.h2>
                <motion.p
                  variants={itemVariants}
                  className="text-lg text-gray-600 mb-6"
                >
                  Founded with a vision to transform ordinary spaces into extraordinary experiences, 
                  Tathastu Event Design & Decor has been serving the beautiful communities of Langford, 
                  Victoria, and Vancouver Island with passion and dedication.
                </motion.p>
                <motion.p
                  variants={itemVariants}
                  className="text-lg text-gray-600 mb-6"
                >
                  Our name "Tathastu" comes from Sanskrit, meaning "so be it" or "may it be so" – 
                  reflecting our commitment to making your event dreams come true. We believe that 
                  every celebration deserves to be special, and we're here to make that happen.
                </motion.p>
                <motion.p
                  variants={itemVariants}
                  className="text-lg text-gray-600"
                >
                  From intimate gatherings to grand celebrations, we bring creativity, quality, 
                  and exceptional service to every event we touch.
                </motion.p>
              </motion.div>
              <motion.div
                variants={itemVariants}
                initial="hidden"
                animate={storyInView ? "visible" : "hidden"}
                className="relative"
              >
                <div className="aspect-square bg-gradient-to-br from-purple-200 to-pink-200 rounded-2xl flex items-center justify-center">
                  <SparklesIcon className="h-24 w-24 text-purple-600" />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section ref={valuesRef} className="py-16 bg-gradient-to-r from-purple-100 to-pink-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={valuesInView ? "visible" : "hidden"}
              className="text-center mb-16"
            >
              <motion.h2
                variants={itemVariants}
                className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
              >
                Our Values
              </motion.h2>
              <motion.p
                variants={itemVariants}
                className="text-xl text-gray-600 max-w-2xl mx-auto"
              >
                The principles that guide everything we do
              </motion.p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  variants={itemVariants}
                  initial="hidden"
                  animate={valuesInView ? "visible" : "hidden"}
                  transition={{ delay: index * 0.2 }}
                  className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full mb-6">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Service Area Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Serving Vancouver Island
              </h2>
              <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                Based in Langford, BC, we proudly serve the entire Vancouver Island region, 
                bringing our expertise and beautiful decorations to communities throughout 
                {siteConfig.business.serviceArea}.
              </p>
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full inline-block">
                <span className="font-semibold">Service Area: {siteConfig.business.serviceArea}</span>
              </div>
            </motion.div>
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
                Let's Create Magic Together
              </h2>
              <p className="text-xl mb-8 opacity-90">
                Ready to start planning your dream event? We'd love to hear from you.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-purple-600 px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Get in Touch
              </motion.button>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default About