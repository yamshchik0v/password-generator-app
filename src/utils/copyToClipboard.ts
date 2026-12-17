const copyToClipboard = async (text: string): Promise<void> => {
  if (text === '') throw new Error('Nothing to copy')
  if (!navigator.clipboard?.writeText) throw new Error('Clipboard API is unavailable')

  await navigator.clipboard.writeText(text)
}
export default copyToClipboard
