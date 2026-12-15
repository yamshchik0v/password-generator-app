import { checkPasswordComposition } from './checkPasswordComposition'
import { analyzePasswordPatterns } from './findPasswordPatterns'
import { passwordCharacters } from './passwordCharacters'
import { estimateBruteForceSeconds } from './estimateBruteForceTime'

const minimumLengthForGood = 8
const minimumEstimatedBitsForStrong = 60
const minLengthForPatternException = 13
const minUncoveredLength = 5

function getObservedAlphabet(value: string) {
  const characters = new Set(value)
  return Object.values(passwordCharacters).filter((group) =>
    [...group].some((character) => characters.has(character)),
  )
}

export function assessPassword(password: string, extendedList?: ReadonlySet<string>) {
  const checks = checkPasswordComposition(password, extendedList)
  if (!checks) return null

  const { patterns, uncovered } = analyzePasswordPatterns(password)
  const canKeepGoodVerdict = password.length >= minLengthForPatternException &&
    uncovered.length >= minUncoveredLength && getObservedAlphabet(uncovered).length >= 2
  const isWeak = password.length < minimumLengthForGood || checks.commonPassword ||
    (patterns.length > 0 && !canKeepGoodVerdict)

  const alphabetSize = getObservedAlphabet(password).reduce((size, group) => size + group.length, 0)
  const entropyBits = password.length * Math.log2(Math.max(1, alphabetSize))
  const isStrong = checks.length && patterns.length === 0 && entropyBits >= minimumEstimatedBitsForStrong
  const verdict = isWeak ? 'weak' : isStrong ? 'strong' : 'good'

  const bruteForceSeconds = estimateBruteForceSeconds(password.length, alphabetSize)
  return { checks, patterns, verdict, entropyBits, bruteForceSeconds } as const
}
