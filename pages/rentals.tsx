
import type { NextPage } from 'next'
import Head from 'next/head'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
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

  const categories = [
    {
      title: "Wedding Decor",
      description: "Elegant centerpieces, backdrops, and decorative elements for your special day",
      items: ["Floral Arrangements", "Table Settings", "Backdrop Designs", "Lighting", "Linens"],
      gradient: "from-sage-500 to-blush-400",
      image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80"
    },
    {
      title: "Party Rentals",
      description: "Everything you need for memorable celebrations and gatherings",
      items: ["Tables & Chairs", "Tents & Canopies", "Sound Systems", "Dance Floors", "Photo Booths"],
      gradient: "from-dusty-500 to-sage-400",
      image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80"
    },
    {
      title: "Corporate Events",
      description: "Professional setups for business meetings and corporate functions",
      items: ["Presentation Equipment", "Conference Tables", "Professional Lighting", "Staging", "Branding Elements"],
      gradient: "from-blush-500 to-dusty-400",
      image: "https://images.unsplash.com/photo-1511578314322-379afb476865?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80"
    },
    {
      title: "Special Occasions",
      description: "Unique decorations for birthdays, anniversaries, and milestone celebrations",
      items: ["Themed Decorations", "Balloon Arrangements", "Custom Signage", "Specialty Lighting", "Entertainment"],
      gradient: "from-sage-600 to-blush-500",
      image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream-50 via-sage-50 to-dusty-50">
      <Head>
        <title>Rentals - {siteConfig.name}</title>
        <meta name="description" content="Browse our extensive collection of event rentals and decorations. From weddings to corporate events, we have everything you need." />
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
              alt="Elegant wedding table setting"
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
                Our Rental Collection
              </motion.h1>
              <motion.p
                variants={itemVariants}
                className="text-xl md:text-2xl text-dusty-700 mb-12 max-w-4xl mx-auto font-light leading-relaxed"
              >
                Discover our extensive range of premium event rentals and decorations.
                Perfect for any occasion, any size, crafted with love and attention to detail.
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Categories Section */}
        <section ref={categoriesRef} className="py-24 bg-cream-50 relative">
          <div className="absolute inset-0 leaf-pattern"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-dusty-800 mb-6 elegant-text">
                Rental Categories
              </h2>
              <p className="text-xl text-dusty-600 max-w-3xl mx-auto font-light">
                From intimate gatherings to grand celebrations, we have everything you need to make your event unforgettable
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              {categories.map((category, index) => (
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
                      alt={category.title}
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
                      {category.items.map((item, itemIndex) => (
                        <div key={item} className="flex items-center">
                          <div className="w-3 h-3 bg-gradient-to-r from-sage-500 to-dusty-400 rounded-full mr-3 flex-shrink-0"></div>
                          <span className="text-dusty-700 font-light">{item}</span>
                        </div>
                      ))}
                    </div>

                    <div className={`bg-gradient-to-r ${category.gradient} p-6 rounded-2xl`}>
                      <button className="text-cream-50 font-medium hover:underline elegant-text text-lg transition-all duration-300 hover:scale-105 inline-block">
                        Explore {category.title} →
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Items Section */}
        <section className="py-24 bg-gradient-to-br from-sage-50 to-cream-100 relative">
          <div className="absolute inset-0 bg-gradient-to-br from-sage-600/5 to-dusty-600/5"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-dusty-800 mb-6 elegant-text">
                Featured Wedding Items
              </h2>
              <p className="text-xl text-dusty-600 max-w-3xl mx-auto font-light">
                Handpicked pieces that add magic to your special day
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-3xl shadow-lg">
                  <img 
                    src="https://images.unsplash.com/photo-1606216794074-735e91aa2c92?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
                    alt="Elegant floral centerpieces"
                    className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dusty-800/70 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="text-2xl font-bold text-cream-50 elegant-text mb-2">Floral Centerpieces</h3>
                    <p className="text-cream-200 font-light">Stunning arrangements that captivate</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-3xl shadow-lg">
                  <img 
                    src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
                    alt="Romantic lighting setup"
                    className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dusty-800/70 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="text-2xl font-bold text-cream-50 elegant-text mb-2">Ambient Lighting</h3>
                    <p className="text-cream-200 font-light">Create the perfect romantic atmosphere</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-3xl shadow-lg">
                  <img 
                    src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
                    alt="Elegant table settings"
                    className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dusty-800/70 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="text-2xl font-bold text-cream-50 elegant-text mb-2">Table Settings</h3>
                    <p className="text-cream-200 font-light">Exquisite dining experiences</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-gradient-to-r from-sage-600 via-dusty-500 to-blush-500 text-cream-50 relative overflow-hidden">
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
                Need Something Specific?
              </h2>
              <p className="text-xl md:text-2xl mb-12 opacity-90 font-light max-w-4xl mx-auto leading-relaxed">
                Can't find what you're looking for? Let's create a custom solution for your event.
                Every celebration is unique, and we're here to make your vision come to life.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-cream-50 text-sage-700 px-10 py-5 rounded-full font-medium text-xl shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-cream-100 elegant-text"
              >
                Request Custom Quote
              </motion.button>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default Rentals
