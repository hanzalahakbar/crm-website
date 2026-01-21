import { useFormValidation } from '../../hooks'
import Input, { Textarea, Select } from '../common/Input'
import Button from '../common/Button'

const DealForm = ({ onSubmit, onCancel, initialValues = {} }) => {
  const {
    isSubmitting,
    isValid,
    handleSubmit,
    getFieldProps,
  } = useFormValidation(
    {
      title: initialValues.title || '',
      value: initialValues.value || '',
      stage: initialValues.stage || '',
      priority: initialValues.priority || '',
      contactName: initialValues.contactName || '',
      expectedCloseDate: initialValues.expectedCloseDate || '',
      description: initialValues.description || '',
    },
    {
      title: [
        { rule: 'required', message: 'Deal title is required' },
        { rule: 'minLength', value: 3, message: 'Must be at least 3 characters' },
      ],
      value: [
        { rule: 'required', message: 'Deal value is required' },
        { rule: 'numeric', message: 'Must be a valid number' },
        { rule: 'min', value: 0, message: 'Value must be positive' },
      ],
      stage: [
        { rule: 'required', message: 'Please select a stage' },
      ],
      priority: [
        { rule: 'required', message: 'Please select a priority' },
      ],
      contactName: [
        { rule: 'required', message: 'Contact name is required' },
      ],
      expectedCloseDate: [
        { rule: 'required', message: 'Expected close date is required' },
      ],
    },
    async (formValues) => {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      onSubmit?.({
        ...formValues,
        value: parseFloat(formValues.value),
      })
    }
  )

  const stageOptions = [
    { value: 'lead', label: 'Lead' },
    { value: 'qualified', label: 'Qualified' },
    { value: 'proposal', label: 'Proposal' },
    { value: 'negotiation', label: 'Negotiation' },
    { value: 'won', label: 'Won' },
    { value: 'lost', label: 'Lost' },
  ]

  const priorityOptions = [
    { value: 'low', label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High' },
  ]

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Title */}
      <Input
        label="Deal Title"
        placeholder="Website Redesign Project"
        required
        {...getFieldProps('title')}
      />

      {/* Value and Stage */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Deal Value ($)"
          type="number"
          placeholder="10000"
          required
          {...getFieldProps('value')}
        />
        <Select
          label="Stage"
          placeholder="Select stage"
          options={stageOptions}
          required
          {...getFieldProps('stage')}
        />
      </div>

      {/* Priority and Contact */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Select
          label="Priority"
          placeholder="Select priority"
          options={priorityOptions}
          required
          {...getFieldProps('priority')}
        />
        <Input
          label="Contact Name"
          placeholder="John Smith"
          required
          {...getFieldProps('contactName')}
        />
      </div>

      {/* Expected Close Date */}
      <Input
        label="Expected Close Date"
        type="date"
        required
        {...getFieldProps('expectedCloseDate')}
      />

      {/* Description */}
      <Textarea
        label="Description"
        placeholder="Describe the deal details..."
        rows={4}
        {...getFieldProps('description')}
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
          {isSubmitting ? 'Saving...' : 'Save Deal'}
        </Button>
      </div>
    </form>
  )
}

export default DealForm
