export function validateFormShape(fields) {
  if (!Array.isArray(fields)) return false
  for (const f of fields) {
    if (typeof f !== 'object' || f === null) return false
    if (!f.id || typeof f.id !== 'string') return false
    if (!f.type || typeof f.type !== 'string') return false

    const allowed = ['text', 'textarea', 'checkbox', 'radio', 'select', 'page-break']
    if (!allowed.includes(f.type)) return false

    if (f.type !== 'page-break') {
      if (typeof f.required !== 'boolean') return false
    }

    if (['checkbox', 'radio', 'select'].includes(f.type)) {
      if (!Array.isArray(f.options)) return false
      for (const o of f.options) {
        if (typeof o !== 'string') return false
      }
    }
  }
  return true
}

export function validateFieldValue(field, value) {
  // Page breaks don't need validation
  if (field.type === 'page-break') return true

  // If field is not required and value is empty, it's valid
  if (!field.required && !value) return true

  // If field is required, check if value is provided
  if (field.required) {
    if (field.type === 'checkbox') {
      // For checkbox, check if at least one option is selected
      return value && Object.values(value).some(v => v === true)
    } else if (field.type === 'radio' || field.type === 'select') {
      // For radio and select, check if a value is selected
      return value && value.trim() !== ''
    } else {
      // For text and textarea, check if value is not empty
      return value && value.toString().trim() !== ''
    }
  }

  return true
}
