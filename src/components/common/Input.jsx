import { forwardRef } from 'react'
import { ExclamationCircleIcon } from '@heroicons/react/24/outline'

const Input = forwardRef(({
  label,
  error,
  hint,
  icon: Icon,
  iconPosition = 'left',
  className = '',
  ...props
}, ref) => {
  const hasIcon = Icon && iconPosition === 'left'
  const hasIconRight = Icon && iconPosition === 'right'

  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300">
          {label}
          {props.required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      <div className="relative">
        {hasIcon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
            <Icon className="w-5 h-5 text-neutral-400" />
          </div>
        )}

        <input
          ref={ref}
          className={`
            w-full py-2 rounded-md text-sm
            bg-white dark:bg-neutral-800
            border ${error ? 'border-red-500' : 'border-neutral-300 dark:border-neutral-600'}
            text-neutral-900 dark:text-neutral-100
            placeholder-neutral-400 dark:placeholder-neutral-500
            focus:outline-none focus:ring-2 ${error ? 'focus:ring-red-500' : 'focus:ring-primary-500'} focus:border-transparent
            disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-neutral-100 dark:disabled:bg-neutral-900
            transition-colors duration-150
            ${hasIcon ? 'pl-10 pr-3' : hasIconRight ? 'pl-3 pr-10' : 'px-3'}
            ${error ? 'pr-10' : ''}
            ${className}
          `}
          {...props}
        />

        {hasIconRight && !error && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
            <Icon className="w-5 h-5 text-neutral-400" />
          </div>
        )}

        {error && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
            <ExclamationCircleIcon className="w-5 h-5 text-red-500" />
          </div>
        )}
      </div>

      {error && (
        <p className="text-sm text-red-500 flex items-center gap-1">
          {error}
        </p>
      )}

      {hint && !error && (
        <p className="text-sm text-neutral-500 dark:text-neutral-400">
          {hint}
        </p>
      )}
    </div>
  )
})

Input.displayName = 'Input'

// Textarea variant
export const Textarea = forwardRef(({
  label,
  error,
  hint,
  className = '',
  rows = 4,
  ...props
}, ref) => {
  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300">
          {label}
          {props.required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      <textarea
        ref={ref}
        rows={rows}
        className={`
          w-full px-3 py-2 rounded-md text-sm
          bg-white dark:bg-neutral-800
          border ${error ? 'border-red-500' : 'border-neutral-300 dark:border-neutral-600'}
          text-neutral-900 dark:text-neutral-100
          placeholder-neutral-400 dark:placeholder-neutral-500
          focus:outline-none focus:ring-2 ${error ? 'focus:ring-red-500' : 'focus:ring-primary-500'} focus:border-transparent
          disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-neutral-100 dark:disabled:bg-neutral-900
          transition-colors duration-150
          resize-none
          ${className}
        `}
        {...props}
      />

      {error && (
        <p className="text-sm text-red-500">{error}</p>
      )}

      {hint && !error && (
        <p className="text-sm text-neutral-500 dark:text-neutral-400">{hint}</p>
      )}
    </div>
  )
})

Textarea.displayName = 'Textarea'

// Select variant
export const Select = forwardRef(({
  label,
  error,
  hint,
  options = [],
  placeholder = 'Select an option',
  className = '',
  ...props
}, ref) => {
  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300">
          {label}
          {props.required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      <select
        ref={ref}
        className={`
          w-full px-3 py-2 rounded-md text-sm
          bg-white dark:bg-neutral-800
          border ${error ? 'border-red-500' : 'border-neutral-300 dark:border-neutral-600'}
          text-neutral-900 dark:text-neutral-100
          focus:outline-none focus:ring-2 ${error ? 'focus:ring-red-500' : 'focus:ring-primary-500'} focus:border-transparent
          disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-neutral-100 dark:disabled:bg-neutral-900
          transition-colors duration-150
          cursor-pointer
          ${className}
        `}
        {...props}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      {error && (
        <p className="text-sm text-red-500">{error}</p>
      )}

      {hint && !error && (
        <p className="text-sm text-neutral-500 dark:text-neutral-400">{hint}</p>
      )}
    </div>
  )
})

Select.displayName = 'Select'

export default Input
