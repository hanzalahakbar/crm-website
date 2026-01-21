const Card = ({ children, className = '', title, subtitle, action, padding = true }) => {
  return (
    <div
      className={`
        bg-white dark:bg-neutral-800
        border border-neutral-200 dark:border-neutral-700
        rounded-lg shadow-sm
        ${className}
      `}
    >
      {(title || action) && (
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 dark:border-neutral-700">
          <div>
            {title && (
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-50">
                {title}
              </h3>
            )}
            {subtitle && (
              <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
                {subtitle}
              </p>
            )}
          </div>
          {action && <div>{action}</div>}
        </div>
      )}
      <div className={padding ? 'p-6' : ''}>
        {children}
      </div>
    </div>
  )
}

// Stat Card variant
export const StatCard = ({ title, value, change, changeType = 'neutral', icon: Icon }) => {
  const changeColors = {
    positive: 'text-green-600 dark:text-green-400',
    negative: 'text-red-600 dark:text-red-400',
    neutral: 'text-neutral-500 dark:text-neutral-400',
  }

  return (
    <div className="bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-lg shadow-sm p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
            {title}
          </p>
          <p className="mt-2 text-3xl font-bold text-neutral-900 dark:text-neutral-50">
            {value}
          </p>
          {change && (
            <p className={`mt-1 text-sm ${changeColors[changeType]}`}>
              {changeType === 'positive' && '↑ '}
              {changeType === 'negative' && '↓ '}
              {change}
            </p>
          )}
        </div>
        {Icon && (
          <div className="p-3 bg-primary-100 dark:bg-primary-900/30 rounded-lg">
            <Icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
          </div>
        )}
      </div>
    </div>
  )
}

// Skeleton variant
export const CardSkeleton = () => (
  <div className="bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-lg shadow-sm p-6">
    <div className="animate-pulse space-y-4">
      <div className="h-4 bg-neutral-200 dark:bg-neutral-700 rounded w-1/3" />
      <div className="h-8 bg-neutral-200 dark:bg-neutral-700 rounded w-1/2" />
      <div className="h-3 bg-neutral-200 dark:bg-neutral-700 rounded w-1/4" />
    </div>
  </div>
)

export default Card
