import { useEffect, useState } from 'react'
import dictionaryUrl from '../../../utils/password/data/common-passwords-ncsc.txt?url'

type DictionaryState =
  | { status: 'loading' | 'unavailable'; passwords?: undefined }
  | { status: 'ready'; passwords: ReadonlySet<string> }

let dictionaryRequest: Promise<ReadonlySet<string>> | undefined

function loadDictionary() {
  dictionaryRequest ??= fetch(dictionaryUrl).then(async (response) => {
    if (!response.ok || response.headers.get('content-type')?.includes('text/html')) {
      throw new Error('Password dictionary could not be loaded')
    }

    const text = (await response.text()).trimEnd()
    if (!text) throw new Error('Password dictionary is empty')
    return new Set(text.split('\n'))
  })

  return dictionaryRequest
}

export function useExtendedPasswordList(): DictionaryState {
  const [dictionary, setDictionary] = useState<DictionaryState>({ status: 'loading' })

  useEffect(() => {
    let active = true
    loadDictionary().then(
      (passwords) => {
        if (active) setDictionary({ status: 'ready', passwords })
      },
      () => {
        if (active) setDictionary({ status: 'unavailable' })
      },
    )

    return () => { active = false }
  }, [])

  return dictionary
}
