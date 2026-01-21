import { useEffect, useRef } from 'react'

/**
 * Hook that detects clicks outside of the referenced element
 *
 * @param {Function} handler - Callback when click outside is detected
 * @param {boolean} enabled - Whether the hook is active
 *
 * @returns {Object} ref - Ref to attach to the element
 *
 * @example
 * const ref = useClickOutside(() => setIsOpen(false))
 * return <div ref={ref}>Dropdown content</div>
 */
const useClickOutside = (handler, enabled = true) => {
  const ref = useRef(null)

  useEffect(() => {
    if (!enabled) return

    const handleClickOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        handler(event)
      }
    }

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        handler(event)
      }
    }

    // Use mousedown for immediate response
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('touchstart', handleClickOutside)
    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('touchstart', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [handler, enabled])

  return ref
}

export default useClickOutside
