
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

  const [ownerRef, ownerInView] = useInView({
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
    <div className="min-h-screen bg-gradient-to-br from-cream-50 via-sage-50 to-dusty-50">
      <Head>
        <title>About Us - {siteConfig.name}</title>
        <meta name="description" content="Learn about Tathastu Event Design & Decor and our passion for creating unforgettable events in Langford, BC." />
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
                Our Story
              </motion.h1>
              <motion.p
                variants={itemVariants}
                className="text-xl md:text-2xl text-dusty-700 mb-8 max-w-3xl mx-auto font-light"
              >
                Crafting timeless moments and unforgettable experiences
                in Langford and throughout Vancouver Island.
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Story Section */}
        <section ref={storyRef} className="py-16 bg-cream-50 relative">
          <div className="absolute inset-0 leaf-pattern"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate={storyInView ? "visible" : "hidden"}
              >
                <motion.h2
                  variants={itemVariants}
                  className="text-4xl font-bold text-dusty-800 mb-6 elegant-text"
                >
                  Welcome to Tathastu Event Design & Decor
                </motion.h2>
                <motion.p
                  variants={itemVariants}
                  className="text-lg text-dusty-600 mb-6 font-light leading-relaxed"
                >
                  Founded with a vision to transform ordinary spaces into extraordinary experiences, 
                  Tathastu Event Design & Decor has been serving the beautiful communities of Langford, 
                  Victoria, and Vancouver Island with passion and dedication.
                </motion.p>
                <motion.p
                  variants={itemVariants}
                  className="text-lg text-dusty-600 mb-6 font-light leading-relaxed"
                >
                  Our name "Tathastu" comes from Sanskrit, meaning "so be it" or "may it be so" – 
                  reflecting our commitment to making your event dreams come true. We believe that 
                  every celebration deserves to be special, and we're here to make that happen.
                </motion.p>
                <motion.p
                  variants={itemVariants}
                  className="text-lg text-dusty-600 font-light leading-relaxed"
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
                <div className="aspect-square bg-gradient-to-br from-sage-200 to-blush-200 rounded-3xl flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-sage-300/30 to-dusty-300/30"></div>
                  <SparklesIcon className="h-24 w-24 text-sage-600 relative z-10" />
                  <div className="absolute top-1/4 right-1/4 w-20 h-20 bg-cream-200/40 organic-blob sway"></div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Owner Section */}
        <section ref={ownerRef} className="py-16 bg-gradient-to-br from-sage-100 to-blush-50 relative">
          <div className="absolute top-10 left-10 w-40 h-40 bg-gradient-to-br from-dusty-200/20 to-sage-200/20 organic-blob float"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                variants={itemVariants}
                initial="hidden"
                animate={ownerInView ? "visible" : "hidden"}
                className="relative order-2 md:order-1"
              >
                <div className="aspect-square bg-gradient-to-br from-blush-200 to-sage-200 rounded-3xl flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-dusty-300/30 to-sage-300/30"></div>
                  <div className="w-32 h-32 bg-gradient-to-br from-sage-400 to-dusty-400 rounded-full flex items-center justify-center relative z-10">
                    <HeartIcon className="h-16 w-16 text-cream-50" />
                  </div>
                  <div className="absolute bottom-1/4 left-1/4 w-16 h-16 bg-blush-200/40 organic-blob sway" style={{animationDelay: '1s'}}></div>
                </div>
              </motion.div>
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate={ownerInView ? "visible" : "hidden"}
                className="order-1 md:order-2"
              >
                <motion.h2
                  variants={itemVariants}
                  className="text-4xl font-bold text-dusty-800 mb-6 elegant-text"
                >
                  Meet Nav Kaur
                </motion.h2>
                <motion.p
                  variants={itemVariants}
                  className="text-lg text-sage-600 mb-4 font-medium"
                >
                  Designer/Owner (She/Her)
                </motion.p>
                <motion.p
                  variants={itemVariants}
                  className="text-lg text-dusty-600 mb-6 font-light leading-relaxed"
                >
                  Nav's passion for creating beautiful, meaningful celebrations stems from her belief 
                  that every love story deserves to be told through thoughtful design and exquisite detail. 
                  With years of experience in event design, she brings both artistic vision and practical 
                  expertise to every project.
                </motion.p>
                <motion.p
                  variants={itemVariants}
                  className="text-lg text-dusty-600 font-light leading-relaxed"
                >
                  Her approach combines traditional elegance with contemporary flair, ensuring that 
                  each event reflects the unique personality and dreams of her clients. Nav's dedication 
                  to perfection and genuine care for her clients' special moments is what makes Tathastu 
                  a trusted name in wedding and event design.
                </motion.p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section ref={valuesRef} className="py-16 bg-cream-50 relative">
          <div className="absolute inset-0 leaf-pattern"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={valuesInView ? "visible" : "hidden"}
              className="text-center mb-16"
            >
              <motion.h2
                variants={itemVariants}
                className="text-4xl md:text-5xl font-bold text-dusty-800 mb-4 elegant-text"
              >
                Our Values
              </motion.h2>
              <motion.p
                variants={itemVariants}
                className="text-xl text-dusty-600 max-w-2xl mx-auto font-light"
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
                  className="text-center p-6 bg-gradient-to-br from-cream-100 to-sage-50 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-500 border border-sage-100"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-sage-500 to-dusty-400 text-cream-50 rounded-full mb-6 sway" style={{animationDelay: `${index * 0.5}s`}}>
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-dusty-800 mb-4 elegant-text">{value.title}</h3>
                  <p className="text-dusty-600 font-light leading-relaxed">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Service Area Section */}
        <section className="py-16 bg-gradient-to-br from-sage-100 to-blush-50 relative">
          <div className="absolute bottom-10 right-10 w-32 h-32 bg-gradient-to-br from-blush-200/30 to-cream-200/30 organic-blob sway" style={{animationDelay: '3s'}}></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold text-dusty-800 mb-6 elegant-text">
                Serving Vancouver Island
              </h2>
              <p className="text-xl text-dusty-600 mb-8 max-w-3xl mx-auto font-light leading-relaxed">
                Based in Langford, BC, we proudly serve the entire Vancouver Island region, 
                bringing our expertise and beautiful decorations to communities throughout 
                {siteConfig.business.serviceArea}.
              </p>
              <div className="bg-gradient-to-r from-sage-600 to-dusty-500 text-cream-50 px-8 py-4 rounded-full inline-block shadow-lg">
                <span className="font-medium elegant-text">Service Area: {siteConfig.business.serviceArea}</span>
              </div>
            </motion.div>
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
                Let's Create Magic Together
              </h2>
              <p className="text-xl mb-8 opacity-90 font-light">
                Ready to start planning your dream event? We'd love to hear from you.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-cream-50 text-sage-700 px-8 py-4 rounded-full font-medium text-lg shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-cream-100"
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
