import { useScrollAnimation } from '../../hooks/useScrollAnimation'

/**
 * Card component with scroll-triggered animation
 */
const AnimatedCard = ({
  children,
  animation = 'fadeInUp',
  delay = 0,
  duration = 500,
  className = '',
  ...props
}) => {
  const { ref, style, isVisible } = useScrollAnimation(animation, {
    delay,
    duration,
    threshold: 0.1,
    triggerOnce: true,
  })

  return (
    <div
      ref={ref}
      style={style}
      className={`
        bg-white dark:bg-neutral-800
        border border-neutral-200 dark:border-neutral-700
        rounded-lg shadow-sm
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  )
}

export default AnimatedCard
