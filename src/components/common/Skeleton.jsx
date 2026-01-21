const Skeleton = ({ className = '', variant = 'default' }) => {
  const variants = {
    default: 'rounded-md',
    circular: 'rounded-full',
    text: 'rounded h-4',
  }

  return (
    <div
      className={`
        animate-pulse
        bg-neutral-200 dark:bg-neutral-700
        ${variants[variant]}
        ${className}
      `}
    />
  )
}

// Preset skeleton patterns
export const TextSkeleton = ({ lines = 3, className = '' }) => (
  <div className={`space-y-2 ${className}`}>
    {[...Array(lines)].map((_, i) => (
      <Skeleton
        key={i}
        className={`h-4 ${i === lines - 1 ? 'w-2/3' : 'w-full'}`}
      />
    ))}
  </div>
)

export const AvatarSkeleton = ({ size = 'md' }) => {
  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  }

  return <Skeleton variant="circular" className={sizes[size]} />
}

export const CardSkeleton = ({ hasImage = false }) => (
  <div className="bg-white dark:bg-neutral-800 rounded-lg shadow-sm border border-neutral-200 dark:border-neutral-700 overflow-hidden">
    {hasImage && <Skeleton className="h-48 w-full rounded-none" />}
    <div className="p-6 space-y-4">
      <Skeleton className="h-6 w-1/3" />
      <TextSkeleton lines={2} />
      <div className="flex gap-2 pt-2">
        <Skeleton className="h-8 w-20" />
        <Skeleton className="h-8 w-20" />
      </div>
    </div>
  </div>
)

export const TableRowSkeleton = ({ columns = 4 }) => (
  <tr>
    {[...Array(columns)].map((_, i) => (
      <td key={i} className="px-4 py-3">
        <Skeleton className="h-4 w-3/4" />
      </td>
    ))}
  </tr>
)

export const ListItemSkeleton = () => (
  <div className="flex items-center gap-3 p-3">
    <AvatarSkeleton size="md" />
    <div className="flex-1 space-y-2">
      <Skeleton className="h-4 w-1/3" />
      <Skeleton className="h-3 w-1/2" />
    </div>
  </div>
)

export default Skeleton
