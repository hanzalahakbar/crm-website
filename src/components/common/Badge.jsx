const Badge = ({
  children,
  variant = 'default',
  size = 'md',
  dot = false,
  removable = false,
  onRemove,
  className = '',
}) => {
  const variants = {
    default: 'bg-neutral-100 text-neutral-700 dark:bg-neutral-700 dark:text-neutral-300',
    primary: 'bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400',
    success: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    warning: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    error: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    info: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  }

  const dotColors = {
    default: 'bg-neutral-500',
    primary: 'bg-primary-500',
    success: 'bg-green-500',
    warning: 'bg-yellow-500',
    error: 'bg-red-500',
    info: 'bg-blue-500',
  }

  const sizes = {
    sm: 'px-1.5 py-0.5 text-xs',
    md: 'px-2 py-0.5 text-xs',
    lg: 'px-2.5 py-1 text-sm',
  }

  return (
    <span
      className={`
        inline-flex items-center gap-1.5 font-medium rounded-full
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
    >
      {dot && (
        <span className={`w-1.5 h-1.5 rounded-full ${dotColors[variant]}`} />
      )}
      {children}
      {removable && (
        <button
          onClick={onRemove}
          className="
            ml-0.5 -mr-0.5 p-0.5 rounded-full
            hover:bg-black/10 dark:hover:bg-white/10
            transition-colors duration-150
          "
        >
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </span>
  )
}

// Status Badge with preset configurations
export const StatusBadge = ({ status }) => {
  const statusConfig = {
    active: { variant: 'success', label: 'Active', dot: true },
    inactive: { variant: 'default', label: 'Inactive', dot: true },
    pending: { variant: 'warning', label: 'Pending', dot: true },
    lead: { variant: 'info', label: 'Lead', dot: true },
    won: { variant: 'success', label: 'Won', dot: true },
    lost: { variant: 'error', label: 'Lost', dot: true },
    qualified: { variant: 'primary', label: 'Qualified', dot: true },
    proposal: { variant: 'info', label: 'Proposal', dot: true },
    negotiation: { variant: 'warning', label: 'Negotiation', dot: true },
  }

  const config = statusConfig[status.toLowerCase()] || {
    variant: 'default',
    label: status,
    dot: false,
  }

  return (
    <Badge variant={config.variant} dot={config.dot}>
      {config.label}
    </Badge>
  )
}

// Priority Badge
export const PriorityBadge = ({ priority }) => {
  const priorityConfig = {
    high: { variant: 'error', label: 'High' },
    medium: { variant: 'warning', label: 'Medium' },
    low: { variant: 'success', label: 'Low' },
  }

  const config = priorityConfig[priority.toLowerCase()] || {
    variant: 'default',
    label: priority,
  }

  return (
    <Badge variant={config.variant} size="sm">
      {config.label}
    </Badge>
  )
}

export default Badge
