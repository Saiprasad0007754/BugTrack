export function getApiErrorMessage(error) {
  const response = error.response?.data
  const validationMessages = response?.errors
    ?.map((item) => item.message)
    .filter(Boolean)

  if (validationMessages?.length) {
    return validationMessages.join(' ')
  }

  return response?.message || error.message || 'Something went wrong. Please try again.'
}
