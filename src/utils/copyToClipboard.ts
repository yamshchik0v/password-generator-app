const copyToClipboard = async (text: string): Promise<void> => {
    try {
    if (!text || text === '') throw new Error('Nothing to copy!')
    await navigator.clipboard.writeText(text)
  } catch (error) {
    console.error(error)
  }
}
export default copyToClipboard