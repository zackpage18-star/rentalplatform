
import type { NextPage } from 'next'
import Head from 'next/head'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { HeartIcon, StarIcon, UsersIcon, SparklesIcon } from '@heroicons/react/24/solid'

const About: NextPage = () => {
  const [heroRef, heroInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [storyRef, storyInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [valuesRef, valuesInView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  }

  return (
    <>
      <Head>
        <title>About Us | Tathastu Event Design & Decor</title>
        <meta name="description" content="Learn about Tathastu Event Design & Decor, your trusted event rental partner in Langford, BC. Discover our story, values, and commitment to excellence." />
      </Head>

      <div className="min-h-screen bg-white pt-20">
        {/* Hero Section */}
        <section ref={heroRef} className="py-16 bg-gradient-to-br from-purple-50 to-pink-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={heroInView ? "visible" : "hidden"}
              className="text-center"
            >
              <motion.h1
                variants={itemVariants}
                className="text-5xl md:text-6xl font-bold text-gray-900 mb-6"
              >
                Our Story
              </motion.h1>
              <motion.p
                variants={itemVariants}
                className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
              >
                Tathastu - meaning "so be it" in Sanskrit - represents our commitment to making your event dreams a reality. Based in beautiful Langford, BC, we bring passion, creativity, and excellence to every celebration.
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Story Section */}
        <section ref={storyRef} className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={storyInView ? "visible" : "hidden"}
              className="grid lg:grid-cols-2 gap-16 items-center"
            >
              <motion.div variants={itemVariants}>
                <h2 className="text-4xl font-bold text-gray-900 mb-6">
                  Crafting Memories Since Day One
                </h2>
                <div className="space-y-6 text-lg text-gray-600">
                  <p>
                    Founded with a vision to transform ordinary spaces into extraordinary experiences, Tathastu Event Design & Decor has been serving the Vancouver Island community with dedication and artistry.
                  </p>
                  <p>
                    Our journey began with a simple belief: every celebration deserves to be special. From intimate gatherings to grand galas, we approach each event as a unique canvas for creating unforgettable memories.
                  </p>
                  <p>
                    Located in the heart of Langford, we're proud to be part of this vibrant community, helping neighbors and friends celebrate life's most precious moments.
                  </p>
                </div>
              </motion.div>
              
              <motion.div
                variants={itemVariants}
                className="relative"
              >
                <div className="aspect-square bg-gradient-to-br from-purple-200 to-pink-200 rounded-3xl flex items-center justify-center">
                  <div className="text-gray-500 text-lg">Company Photo Placeholder</div>
                </div>
                <motion.div
                  className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center"
                  animate={{
                    rotate: [0, 360],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                >
                  <SparklesIcon className="w-10 h-10 text-white" />
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Values Section */}
        <section ref={valuesRef} className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={valuesInView ? "visible" : "hidden"}
            >
              <motion.div variants={itemVariants} className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                  Our Values
                </h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                  The principles that guide everything we do
                </p>
              </motion.div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                <motion.div
                  variants={itemVariants}
                  className="text-center group"
                >
                  <motion.div
                    className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300"
                  >
                    <HeartIcon className="w-10 h-10 text-white" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Passion</h3>
                  <p className="text-gray-600">
                    We pour our heart into every project, treating each event as if it were our own celebration.
                  </p>
                </motion.div>

                <motion.div
                  variants={itemVariants}
                  className="text-center group"
                >
                  <motion.div
                    className="w-20 h-20 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300"
                  >
                    <StarIcon className="w-10 h-10 text-white" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Excellence</h3>
                  <p className="text-gray-600">
                    We maintain the highest standards in everything from our inventory to our service delivery.
                  </p>
                </motion.div>

                <motion.div
                  variants={itemVariants}
                  className="text-center group"
                >
                  <motion.div
                    className="w-20 h-20 bg-gradient-to-r from-pink-500 to-red-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300"
                  >
                    <UsersIcon className="w-10 h-10 text-white" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Community</h3>
                  <p className="text-gray-600">
                    Proudly serving Langford and Vancouver Island, we're committed to our local community.
                  </p>
                </motion.div>

                <motion.div
                  variants={itemVariants}
                  className="text-center group"
                >
                  <motion.div
                    className="w-20 h-20 bg-gradient-to-r from-green-500 to-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300"
                  >
                    <SparklesIcon className="w-10 h-10 text-white" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Creativity</h3>
                  <p className="text-gray-600">
                    Every event is unique, and we love bringing fresh, innovative ideas to life.
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Statistics */}
        <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-4 gap-8 text-center"
            >
              <div>
                <motion.div
                  className="text-4xl md:text-5xl font-bold mb-2"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 1, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  500+
                </motion.div>
                <p className="text-lg opacity-90">Events Completed</p>
              </div>
              <div>
                <motion.div
                  className="text-4xl md:text-5xl font-bold mb-2"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 1, delay: 0.4 }}
                  viewport={{ once: true }}
                >
                  5+
                </motion.div>
                <p className="text-lg opacity-90">Years Experience</p>
              </div>
              <div>
                <motion.div
                  className="text-4xl md:text-5xl font-bold mb-2"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 1, delay: 0.6 }}
                  viewport={{ once: true }}
                >
                  1000+
                </motion.div>
                <p className="text-lg opacity-90">Happy Clients</p>
              </div>
              <div>
                <motion.div
                  className="text-4xl md:text-5xl font-bold mb-2"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 1, delay: 0.8 }}
                  viewport={{ once: true }}
                >
                  100%
                </motion.div>
                <p className="text-lg opacity-90">Satisfaction Rate</p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Ready to Work Together?
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Let's create something beautiful for your next event
              </p>
              <motion.button
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-10 py-4 rounded-full text-lg font-semibold hover:shadow-xl transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get Started Today
              </motion.button>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  )
}

export default About
