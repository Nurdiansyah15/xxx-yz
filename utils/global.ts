function formatNumber(
  value: number | string,
  thousandSeparator: string = ',',
  decimalSeparator: string = '.',
): string {
  const num = typeof value === 'string' ? parseFloat(value) : value
  if (isNaN(num)) return '0'

  const [integerPart, decimalPart] = num.toString().split('.')

  const formattedInt = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, thousandSeparator)

  return decimalPart !== undefined
    ? `${formattedInt}${decimalSeparator}${decimalPart}`
    : formattedInt
}

export { formatNumber }
