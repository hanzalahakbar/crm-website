import { useFormValidation } from '../../hooks'
import Input, { Textarea, Select } from '../common/Input'
import Button from '../common/Button'

const ContactForm = ({ onSubmit, onCancel, initialValues = {} }) => {
  const {
    values,
    errors,
    touched,
    isSubmitting,
    isValid,
    handleChange,
    handleBlur,
    handleSubmit,
    getFieldProps,
  } = useFormValidation(
    {
      firstName: initialValues.firstName || '',
      lastName: initialValues.lastName || '',
      email: initialValues.email || '',
      phone: initialValues.phone || '',
      company: initialValues.company || '',
      jobTitle: initialValues.jobTitle || '',
      status: initialValues.status || '',
      notes: initialValues.notes || '',
    },
    {
      firstName: [
        { rule: 'required', message: 'First name is required' },
        { rule: 'minLength', value: 2, message: 'Must be at least 2 characters' },
      ],
      lastName: [
        { rule: 'required', message: 'Last name is required' },
        { rule: 'minLength', value: 2, message: 'Must be at least 2 characters' },
      ],
      email: [
        { rule: 'required', message: 'Email is required' },
        { rule: 'email', message: 'Please enter a valid email address' },
      ],
      phone: [
        { rule: 'phone', message: 'Please enter a valid phone number' },
      ],
      company: [
        { rule: 'required', message: 'Company is required' },
      ],
      status: [
        { rule: 'required', message: 'Please select a status' },
      ],
    },
    async (formValues) => {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))
      onSubmit?.(formValues)
    }
  )

  const statusOptions = [
    { value: 'lead', label: 'Lead' },
    { value: 'qualified', label: 'Qualified' },
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
  ]

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Name Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="First Name"
          placeholder="John"
          required
          {...getFieldProps('firstName')}
        />
        <Input
          label="Last Name"
          placeholder="Doe"
          required
          {...getFieldProps('lastName')}
        />
      </div>

      {/* Contact Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Email"
          type="email"
          placeholder="john@example.com"
          required
          {...getFieldProps('email')}
        />
        <Input
          label="Phone"
          type="tel"
          placeholder="+1 (555) 123-4567"
          {...getFieldProps('phone')}
        />
      </div>

      {/* Company Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Company"
          placeholder="Acme Inc"
          required
          {...getFieldProps('company')}
        />
        <Input
          label="Job Title"
          placeholder="Sales Manager"
          {...getFieldProps('jobTitle')}
        />
      </div>

      {/* Status */}
      <Select
        label="Status"
        placeholder="Select a status"
        options={statusOptions}
        required
        {...getFieldProps('status')}
      />

      {/* Notes */}
      <Textarea
        label="Notes"
        placeholder="Add any additional notes about this contact..."
        rows={4}
        {...getFieldProps('notes')}
      />

      {/* Form Actions */}
      <div className="flex items-center justify-end gap-3 pt-4 border-t border-neutral-200 dark:border-neutral-700">
        {onCancel && (
          <Button type="button" variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button
          type="submit"
          loading={isSubmitting}
          disabled={!isValid || isSubmitting}
        >
          {isSubmitting ? 'Saving...' : 'Save Contact'}
        </Button>
      </div>
    </form>
  )
}

export default ContactForm
