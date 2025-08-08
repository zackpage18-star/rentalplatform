
import type { NextPage } from 'next'
import Head from 'next/head'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { PhoneIcon, EnvelopeIcon, MapPinIcon, ClockIcon } from '@heroicons/react/24/solid'
import Navigation from '../components/Navigation'
import { siteConfig } from '../lib/siteConfig'

const Contact: NextPage = () => {
  const [heroRef, heroInView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

  const [formRef, formInView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

  const [infoRef, infoInView] = useInView({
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

  const contactInfo = [
    {
      icon: <PhoneIcon className="h-6 w-6" />,
      title: "Phone",
      details: siteConfig.links.phone,
      description: "Call us for immediate assistance"
    },
    {
      icon: <EnvelopeIcon className="h-6 w-6" />,
      title: "Email",
      details: siteConfig.links.email,
      description: "Send us your event details"
    },
    {
      icon: <MapPinIcon className="h-6 w-6" />,
      title: "Location",
      details: siteConfig.links.address,
      description: "Visit us for consultations"
    },
    {
      icon: <ClockIcon className="h-6 w-6" />,
      title: "Business Hours",
      details: `${siteConfig.business.hours.weekdays} (Mon-Fri)`,
      description: siteConfig.business.hours.weekends
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream-50 via-sage-50 to-dusty-50">
      <Head>
        <title>Contact Us - {siteConfig.name}</title>
        <meta name="description" content="Get in touch with Tathastu Event Design & Decor for your event planning needs. Contact us for quotes and consultations." />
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
                Let's Plan Together
              </motion.h1>
              <motion.p
                variants={itemVariants}
                className="text-xl md:text-2xl text-dusty-700 mb-8 max-w-3xl mx-auto font-light"
              >
                Ready to create something magical? Get in touch and let's discuss your vision.
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Contact Form and Info Section */}
        <section className="py-16 bg-cream-50 relative">
          <div className="absolute inset-0 leaf-pattern"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <motion.div
                ref={formRef}
                variants={containerVariants}
                initial="hidden"
                animate={formInView ? "visible" : "hidden"}
                className="bg-gradient-to-br from-cream-100 to-sage-50 rounded-3xl shadow-lg p-8 border border-sage-100"
              >
                <motion.h2
                  variants={itemVariants}
                  className="text-3xl font-bold text-dusty-800 mb-6 elegant-text"
                >
                  Send us a Message
                </motion.h2>
                <form className="space-y-6">
                  <motion.div variants={itemVariants} className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-dusty-700 mb-2">
                        First Name
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        className="w-full px-4 py-3 border border-sage-200 rounded-xl focus:ring-2 focus:ring-sage-500 focus:border-transparent bg-cream-50"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-dusty-700 mb-2">
                        Last Name
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        className="w-full px-4 py-3 border border-sage-200 rounded-xl focus:ring-2 focus:ring-sage-500 focus:border-transparent bg-cream-50"
                        required
                      />
                    </div>
                  </motion.div>
                  
                  <motion.div variants={itemVariants}>
                    <label htmlFor="email" className="block text-sm font-medium text-dusty-700 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="w-full px-4 py-3 border border-sage-200 rounded-xl focus:ring-2 focus:ring-sage-500 focus:border-transparent bg-cream-50"
                      required
                    />
                  </motion.div>

                  <motion.div variants={itemVariants}>
                    <label htmlFor="phone" className="block text-sm font-medium text-dusty-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      className="w-full px-4 py-3 border border-sage-200 rounded-xl focus:ring-2 focus:ring-sage-500 focus:border-transparent bg-cream-50"
                    />
                  </motion.div>

                  <motion.div variants={itemVariants}>
                    <label htmlFor="eventType" className="block text-sm font-medium text-dusty-700 mb-2">
                      Event Type
                    </label>
                    <select
                      id="eventType"
                      name="eventType"
                      className="w-full px-4 py-3 border border-sage-200 rounded-xl focus:ring-2 focus:ring-sage-500 focus:border-transparent bg-cream-50"
                    >
                      <option value="">Select Event Type</option>
                      <option value="wedding">Wedding</option>
                      <option value="birthday">Birthday Party</option>
                      <option value="corporate">Corporate Event</option>
                      <option value="anniversary">Anniversary</option>
                      <option value="other">Other</option>
                    </select>
                  </motion.div>

                  <motion.div variants={itemVariants}>
                    <label htmlFor="message" className="block text-sm font-medium text-dusty-700 mb-2">
                      Tell us about your event
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      className="w-full px-4 py-3 border border-sage-200 rounded-xl focus:ring-2 focus:ring-sage-500 focus:border-transparent bg-cream-50"
                      placeholder="Describe your vision, date, location, and any specific requirements..."
                      required
                    ></textarea>
                  </motion.div>

                  <motion.button
                    variants={itemVariants}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full bg-gradient-to-r from-sage-600 to-dusty-500 text-cream-50 py-4 px-6 rounded-xl font-medium text-lg shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    Send Message
                  </motion.button>
                </form>
              </motion.div>

              {/* Contact Information */}
              <motion.div
                ref={infoRef}
                variants={containerVariants}
                initial="hidden"
                animate={infoInView ? "visible" : "hidden"}
                className="space-y-8"
              >
                <motion.div variants={itemVariants}>
                  <h2 className="text-3xl font-bold text-dusty-800 mb-6 elegant-text">Get in Touch</h2>
                  <p className="text-lg text-dusty-600 mb-8 font-light leading-relaxed">
                    We'd love to hear about your upcoming event and discuss how we can make it extraordinary.
                  </p>
                </motion.div>

                {contactInfo.map((info, index) => (
                  <motion.div
                    key={info.title}
                    variants={itemVariants}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start space-x-4 p-6 bg-gradient-to-br from-cream-100 to-sage-50 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 border border-sage-100"
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-sage-500 to-dusty-400 text-cream-50 rounded-xl flex items-center justify-center">
                      {info.icon}
                    </div>
                    <div>
                      <h3 className="font-medium text-dusty-800 text-lg elegant-text">{info.title}</h3>
                      <p className="text-sage-600 font-medium">{info.details}</p>
                      <p className="text-dusty-600 text-sm mt-1 font-light">{info.description}</p>
                    </div>
                  </motion.div>
                ))}

                <motion.div
                  variants={itemVariants}
                  className="bg-gradient-to-r from-sage-600 to-dusty-500 text-cream-50 p-6 rounded-3xl shadow-lg"
                >
                  <h3 className="text-xl font-bold mb-4 elegant-text">Service Area</h3>
                  <p className="text-lg opacity-90 font-light">
                    We proudly serve {siteConfig.business.serviceArea} and surrounding areas.
                  </p>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default Contact
