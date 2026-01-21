import { FolderIcon } from '@heroicons/react/24/outline'
import Button from './Button'

const EmptyState = ({
  icon: Icon = FolderIcon,
  title = 'No data',
  description = 'Get started by creating your first item.',
  action,
  actionLabel,
  onAction,
  className = '',
}) => {
  return (
    <div className={`flex flex-col items-center justify-center py-12 px-4 ${className}`}>
      <div className="w-12 h-12 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center mb-4">
        <Icon className="w-6 h-6 text-neutral-400" />
      </div>
      <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 mb-1">
        {title}
      </h3>
      <p className="text-sm text-neutral-500 dark:text-neutral-400 text-center max-w-sm mb-4">
        {description}
      </p>
      {(action || (actionLabel && onAction)) && (
        action || (
          <Button onClick={onAction}>
            {actionLabel}
          </Button>
        )
      )}
    </div>
  )
}

export default EmptyState
