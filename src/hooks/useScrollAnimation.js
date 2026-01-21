import { useEffect, useRef, useState, useCallback } from 'react'

/**
 * Hook for detecting when an element enters the viewport
 * Uses Intersection Observer API
 *
 * @param {Object} options - Intersection Observer options
 * @param {number} options.threshold - Visibility threshold (0-1)
 * @param {string} options.rootMargin - Root margin
 * @param {boolean} options.triggerOnce - Only trigger once
 *
 * @returns {Object} { ref, isVisible, hasAnimated }
 */
export const useInView = (options = {}) => {
  const {
    threshold = 0.1,
    rootMargin = '0px',
    triggerOnce = true,
  } = options

  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    // Skip if already animated and triggerOnce is true
    if (triggerOnce && hasAnimated) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting

        if (visible) {
          setIsVisible(true)
          setHasAnimated(true)

          if (triggerOnce) {
            observer.unobserve(element)
          }
        } else if (!triggerOnce) {
          setIsVisible(false)
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(element)

    return () => observer.disconnect()
  }, [threshold, rootMargin, triggerOnce, hasAnimated])

  return { ref, isVisible, hasAnimated }
}

/**
 * Hook for scroll-triggered animations with predefined animation classes
 *
 * @param {string} animation - Animation type
 * @param {Object} options - Animation options
 *
 * @returns {Object} { ref, className, style }
 */
export const useScrollAnimation = (animation = 'fadeIn', options = {}) => {
  const {
    threshold = 0.1,
    rootMargin = '0px 0px -50px 0px',
    triggerOnce = true,
    delay = 0,
    duration = 500,
  } = options

  const { ref, isVisible } = useInView({ threshold, rootMargin, triggerOnce })

  // Animation configurations
  const animations = {
    fadeIn: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
    },
    fadeInUp: {
      initial: { opacity: 0, transform: 'translateY(20px)' },
      animate: { opacity: 1, transform: 'translateY(0)' },
    },
    fadeInDown: {
      initial: { opacity: 0, transform: 'translateY(-20px)' },
      animate: { opacity: 1, transform: 'translateY(0)' },
    },
    fadeInLeft: {
      initial: { opacity: 0, transform: 'translateX(-20px)' },
      animate: { opacity: 1, transform: 'translateX(0)' },
    },
    fadeInRight: {
      initial: { opacity: 0, transform: 'translateX(20px)' },
      animate: { opacity: 1, transform: 'translateX(0)' },
    },
    scaleIn: {
      initial: { opacity: 0, transform: 'scale(0.95)' },
      animate: { opacity: 1, transform: 'scale(1)' },
    },
    slideUp: {
      initial: { opacity: 0, transform: 'translateY(40px)' },
      animate: { opacity: 1, transform: 'translateY(0)' },
    },
  }

  const config = animations[animation] || animations.fadeIn
  const currentStyle = isVisible ? config.animate : config.initial

  const style = {
    ...currentStyle,
    transition: `all ${duration}ms ease-out ${delay}ms`,
  }

  return { ref, style, isVisible }
}

/**
 * Hook for staggered animations on multiple children
 *
 * @param {number} itemCount - Number of items to animate
 * @param {Object} options - Animation options
 *
 * @returns {Object} { containerRef, getItemProps, isVisible }
 */
export const useStaggerAnimation = (itemCount, options = {}) => {
  const {
    threshold = 0.1,
    rootMargin = '0px',
    triggerOnce = true,
    staggerDelay = 100,
    duration = 500,
    animation = 'fadeInUp',
  } = options

  const { ref: containerRef, isVisible } = useInView({ threshold, rootMargin, triggerOnce })

  const animations = {
    fadeIn: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
    },
    fadeInUp: {
      initial: { opacity: 0, transform: 'translateY(20px)' },
      animate: { opacity: 1, transform: 'translateY(0)' },
    },
    fadeInLeft: {
      initial: { opacity: 0, transform: 'translateX(-20px)' },
      animate: { opacity: 1, transform: 'translateX(0)' },
    },
    scaleIn: {
      initial: { opacity: 0, transform: 'scale(0.9)' },
      animate: { opacity: 1, transform: 'scale(1)' },
    },
  }

  const config = animations[animation] || animations.fadeInUp

  const getItemProps = useCallback((index) => {
    const delay = index * staggerDelay
    const currentStyle = isVisible ? config.animate : config.initial

    return {
      style: {
        ...currentStyle,
        transition: `all ${duration}ms ease-out ${delay}ms`,
      },
    }
  }, [isVisible, staggerDelay, duration, config])

  return { containerRef, getItemProps, isVisible }
}

/**
 * Hook for scroll progress indicator
 *
 * @returns {number} Scroll progress (0-1)
 */
export const useScrollProgress = () => {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrollProgress = docHeight > 0 ? scrollTop / docHeight : 0
      setProgress(Math.min(Math.max(scrollProgress, 0), 1))
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll() // Initial calculation

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return progress
}

/**
 * Hook for parallax scrolling effect
 *
 * @param {number} speed - Parallax speed multiplier
 *
 * @returns {Object} { ref, style }
 */
export const useParallax = (speed = 0.5) => {
  const ref = useRef(null)
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return

      const rect = ref.current.getBoundingClientRect()
      const scrolled = window.scrollY
      const elementTop = rect.top + scrolled
      const relativeScroll = scrolled - elementTop + window.innerHeight

      setOffset(relativeScroll * speed)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [speed])

  const style = {
    transform: `translateY(${offset}px)`,
  }

  return { ref, style, offset }
}

export default useScrollAnimation
