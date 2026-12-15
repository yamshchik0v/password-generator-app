import { Fragment } from 'react'
import KeyboardKey from './KeyboardKey'

const keyLabels: Readonly<Record<string, string>> = { Space: 'Пробел' }

export default function KeyboardShortcut({ keys }: { keys: readonly string[] }) {
  return (
    <span style={{ whiteSpace: 'nowrap' }}>
      {keys.map((key, index) => (
        <Fragment key={`${key}-${index}`}>
          {index > 0 && ' + '}
          <KeyboardKey>{keyLabels[key] ?? key}</KeyboardKey>
        </Fragment>
      ))}
    </span>
  )
}
