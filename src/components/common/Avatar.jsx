const Avatar = ({
  src,
  alt,
  name,
  size = 'md',
  status,
  className = '',
}) => {
  const sizes = {
    xs: 'w-6 h-6 text-xs',
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base',
    xl: 'w-16 h-16 text-lg',
    '2xl': 'w-20 h-20 text-xl',
  }

  const statusColors = {
    online: 'bg-green-500',
    offline: 'bg-neutral-400',
    busy: 'bg-red-500',
    away: 'bg-yellow-500',
  }

  const statusSizes = {
    xs: 'w-1.5 h-1.5',
    sm: 'w-2 h-2',
    md: 'w-2.5 h-2.5',
    lg: 'w-3 h-3',
    xl: 'w-3.5 h-3.5',
    '2xl': 'w-4 h-4',
  }

  // Get initials from name
  const getInitials = (name) => {
    if (!name) return '?'
    const parts = name.split(' ')
    if (parts.length === 1) return parts[0].charAt(0).toUpperCase()
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase()
  }

  // Generate consistent color based on name
  const getColorClass = (name) => {
    if (!name) return 'bg-neutral-500'
    const colors = [
      'bg-primary-500',
      'bg-blue-500',
      'bg-purple-500',
      'bg-pink-500',
      'bg-orange-500',
      'bg-teal-500',
      'bg-indigo-500',
      'bg-cyan-500',
    ]
    const index = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
    return colors[index % colors.length]
  }

  return (
    <div className={`relative inline-flex ${className}`}>
      {src ? (
        <img
          src={src}
          alt={alt || name || 'Avatar'}
          className={`
            ${sizes[size]}
            rounded-full object-cover
            ring-2 ring-white dark:ring-neutral-800
          `}
        />
      ) : (
        <div
          className={`
            ${sizes[size]}
            ${getColorClass(name)}
            rounded-full flex items-center justify-center
            font-semibold text-white
            ring-2 ring-white dark:ring-neutral-800
          `}
        >
          {getInitials(name)}
        </div>
      )}

      {status && (
        <span
          className={`
            absolute bottom-0 right-0
            ${statusSizes[size]}
            ${statusColors[status]}
            rounded-full
            ring-2 ring-white dark:ring-neutral-800
          `}
        />
      )}
    </div>
  )
}

// Avatar Group
export const AvatarGroup = ({ avatars, max = 4, size = 'md' }) => {
  const visible = avatars.slice(0, max)
  const remaining = avatars.length - max

  const overlapMargins = {
    xs: '-ml-2',
    sm: '-ml-2',
    md: '-ml-3',
    lg: '-ml-4',
    xl: '-ml-5',
    '2xl': '-ml-6',
  }

  return (
    <div className="flex items-center">
      {visible.map((avatar, index) => (
        <div
          key={avatar.id || index}
          className={index > 0 ? overlapMargins[size] : ''}
        >
          <Avatar {...avatar} size={size} />
        </div>
      ))}
      {remaining > 0 && (
        <div
          className={`
            ${overlapMargins[size]}
            ${size === 'xs' ? 'w-6 h-6 text-xs' : ''}
            ${size === 'sm' ? 'w-8 h-8 text-xs' : ''}
            ${size === 'md' ? 'w-10 h-10 text-sm' : ''}
            ${size === 'lg' ? 'w-12 h-12 text-base' : ''}
            ${size === 'xl' ? 'w-16 h-16 text-lg' : ''}
            rounded-full flex items-center justify-center
            bg-neutral-200 dark:bg-neutral-700
            text-neutral-600 dark:text-neutral-300
            font-medium
            ring-2 ring-white dark:ring-neutral-800
          `}
        >
          +{remaining}
        </div>
      )}
    </div>
  )
}

export default Avatar
