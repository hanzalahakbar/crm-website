import { useState, useCallback, useMemo } from 'react'

/**
 * Built-in validation rules
 */
const validators = {
  required: (value, message = 'This field is required') => {
    if (value === null || value === undefined || value === '') return message
    if (Array.isArray(value) && value.length === 0) return message
    return null
  },

  email: (value, message = 'Please enter a valid email') => {
    if (!value) return null
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(value) ? null : message
  },

  minLength: (value, length, message) => {
    if (!value) return null
    return value.length >= length ? null : (message || `Must be at least ${length} characters`)
  },

  maxLength: (value, length, message) => {
    if (!value) return null
    return value.length <= length ? null : (message || `Must be no more than ${length} characters`)
  },

  min: (value, min, message) => {
    if (value === '' || value === null || value === undefined) return null
    return Number(value) >= min ? null : (message || `Must be at least ${min}`)
  },

  max: (value, max, message) => {
    if (value === '' || value === null || value === undefined) return null
    return Number(value) <= max ? null : (message || `Must be no more than ${max}`)
  },

  pattern: (value, regex, message = 'Invalid format') => {
    if (!value) return null
    return regex.test(value) ? null : message
  },

  match: (value, matchValue, message = 'Fields do not match') => {
    return value === matchValue ? null : message
  },

  phone: (value, message = 'Please enter a valid phone number') => {
    if (!value) return null
    const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/
    return phoneRegex.test(value) ? null : message
  },

  url: (value, message = 'Please enter a valid URL') => {
    if (!value) return null
    try {
      new URL(value)
      return null
    } catch {
      return message
    }
  },

  numeric: (value, message = 'Must be a number') => {
    if (!value) return null
    return !isNaN(Number(value)) ? null : message
  },
}

/**
 * Form validation hook
 *
 * @param {Object} initialValues - Initial form values
 * @param {Object} validationSchema - Validation rules for each field
 * @param {Function} onSubmit - Submit handler (receives values if valid)
 *
 * @example
 * const { values, errors, handleChange, handleSubmit, isValid } = useFormValidation(
 *   { email: '', password: '' },
 *   {
 *     email: [
 *       { rule: 'required' },
 *       { rule: 'email' }
 *     ],
 *     password: [
 *       { rule: 'required' },
 *       { rule: 'minLength', value: 8 }
 *     ]
 *   },
 *   (values) => console.log('Submit:', values)
 * )
 */
const useFormValidation = (initialValues = {}, validationSchema = {}, onSubmit) => {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Validate a single field
  const validateField = useCallback((name, value) => {
    const rules = validationSchema[name]
    if (!rules) return null

    for (const ruleConfig of rules) {
      const { rule, value: ruleValue, message } = ruleConfig
      const validator = validators[rule]

      if (!validator) {
        // Custom validation function
        if (typeof rule === 'function') {
          const error = rule(value, values)
          if (error) return error
        }
        continue
      }

      const error = validator(value, ruleValue, message)
      if (error) return error
    }

    return null
  }, [validationSchema, values])

  // Validate all fields
  const validateAll = useCallback(() => {
    const newErrors = {}
    let isValid = true

    Object.keys(validationSchema).forEach((name) => {
      const error = validateField(name, values[name])
      if (error) {
        newErrors[name] = error
        isValid = false
      }
    })

    setErrors(newErrors)
    return isValid
  }, [validationSchema, values, validateField])

  // Handle input change
  const handleChange = useCallback((e) => {
    const { name, value, type, checked } = e.target
    const newValue = type === 'checkbox' ? checked : value

    setValues((prev) => ({ ...prev, [name]: newValue }))

    // Validate on change if field was touched
    if (touched[name]) {
      const error = validateField(name, newValue)
      setErrors((prev) => ({ ...prev, [name]: error }))
    }
  }, [touched, validateField])

  // Handle blur (mark as touched and validate)
  const handleBlur = useCallback((e) => {
    const { name, value } = e.target

    setTouched((prev) => ({ ...prev, [name]: true }))
    const error = validateField(name, value)
    setErrors((prev) => ({ ...prev, [name]: error }))
  }, [validateField])

  // Set a single value programmatically
  const setValue = useCallback((name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }))
  }, [])

  // Set multiple values
  const setMultipleValues = useCallback((newValues) => {
    setValues((prev) => ({ ...prev, ...newValues }))
  }, [])

  // Set a single error programmatically
  const setError = useCallback((name, error) => {
    setErrors((prev) => ({ ...prev, [name]: error }))
  }, [])

  // Clear all errors
  const clearErrors = useCallback(() => {
    setErrors({})
  }, [])

  // Reset form to initial values
  const reset = useCallback(() => {
    setValues(initialValues)
    setErrors({})
    setTouched({})
    setIsSubmitting(false)
  }, [initialValues])

  // Handle form submission
  const handleSubmit = useCallback(async (e) => {
    if (e) e.preventDefault()

    // Mark all fields as touched
    const allTouched = Object.keys(validationSchema).reduce(
      (acc, key) => ({ ...acc, [key]: true }),
      {}
    )
    setTouched(allTouched)

    // Validate all fields
    const isValid = validateAll()

    if (!isValid) return

    setIsSubmitting(true)

    try {
      if (onSubmit) {
        await onSubmit(values)
      }
    } catch (error) {
      console.error('Form submission error:', error)
    } finally {
      setIsSubmitting(false)
    }
  }, [validationSchema, validateAll, values, onSubmit])

  // Check if form is valid (memoized)
  const isValid = useMemo(() => {
    return Object.keys(validationSchema).every((name) => {
      const error = validateField(name, values[name])
      return !error
    })
  }, [validationSchema, values, validateField])

  // Get field props helper
  const getFieldProps = useCallback((name) => ({
    name,
    value: values[name] || '',
    onChange: handleChange,
    onBlur: handleBlur,
    error: touched[name] ? errors[name] : null,
  }), [values, handleChange, handleBlur, touched, errors])

  return {
    values,
    errors,
    touched,
    isSubmitting,
    isValid,
    handleChange,
    handleBlur,
    handleSubmit,
    setValue,
    setMultipleValues,
    setError,
    clearErrors,
    reset,
    getFieldProps,
    validateField,
    validateAll,
  }
}

export default useFormValidation
export { validators }
