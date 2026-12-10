export function isContactFormComplete(formValues) {
  return ['name', 'email', 'message'].every(
    field =>
      typeof formValues[field] === 'string' &&
      formValues[field].trim() !== ''
  )
}
