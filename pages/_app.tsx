
import '../styles/globals.css'
import type { AppProps } from 'next/app'
import { useEffect } from 'react'

function MyApp({ Component, pageProps }: AppProps) {
  useEffect(() => {
    // Remove preload class after page loads to enable animations
    const timer = setTimeout(() => {
      document.body.classList.remove('preload')
    }, 500)

    // Add preload class to prevent animations during page load
    document.body.classList.add('preload')

    return () => clearTimeout(timer)
  }, [])

  return <Component {...pageProps} />
}

export default MyApp
