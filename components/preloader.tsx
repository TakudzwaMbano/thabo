'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

export function Preloader() {
  const [visible, setVisible] = useState(true)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const startedAt = Date.now()
    const minimumDuration = reduceMotion ? 250 : 1400

    const finish = () => {
      const remaining = Math.max(0, minimumDuration - (Date.now() - startedAt))
      window.setTimeout(() => setVisible(false), remaining)
    }

    if (document.readyState === 'complete') {
      finish()
    } else {
      window.addEventListener('load', finish, { once: true })
    }

    document.documentElement.classList.add('preloader-active')

    return () => {
      window.removeEventListener('load', finish)
      document.documentElement.classList.remove('preloader-active')
    }
  }, [reduceMotion])

  useEffect(() => {
    if (!visible) {
      document.documentElement.classList.remove('preloader-active')
    }
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="site-preloader"
          role="status"
          aria-label="Loading Nutec Masters"
          initial={{ opacity: 1 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -18 }}
          transition={{ duration: reduceMotion ? 0.15 : 0.65, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="preloader-mark" aria-hidden="true">
            <motion.img
              src="/logos/logo.jpeg"
              alt=""
              initial={reduceMotion ? false : { opacity: 0, scale: 0.82, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : 0.12, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
          <div className="preloader-progress" aria-hidden="true">
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: reduceMotion ? 0.25 : 1.25, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
