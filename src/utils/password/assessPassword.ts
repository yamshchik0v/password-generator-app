import { checkPasswordComposition } from './checkPasswordComposition'
import { analyzePasswordPatterns } from './findPasswordPatterns'
import { getEnabledCharacterGroups, passwordCharacters } from './passwordCharacters'
import { estimateBruteForceSeconds } from './estimateBruteForceTime'
import type { pwConfiguration } from './types'

const minimumLengthForGood = 8
const minimumRandomBitsForStrong = 60
const minLengthForPatternException = 13
const minUncoveredLength = 5

function getObservedAlphabet(value: string) {
  const characters = new Set(value)
  return Object.values(passwordCharacters).filter((group) =>
    [...group].some((character) => characters.has(character)),
  )
}

function getMinimumRandomBits(length: number, groups: string[]): number {
  if (groups.length === 0) return 0

  // The generator chooses a group first. Characters in the smallest group are the most likely.
  const smallestGroupSize = Math.min(...groups.map((group) => group.length))
  return length * Math.log2(groups.length * smallestGroupSize)
}

export function assessPassword(password: string, generationConfiguration: pwConfiguration | null = null) {
  const checks = checkPasswordComposition(password)
  if (!checks) return null

  const { patterns, uncovered } = analyzePasswordPatterns(password)
  const canKeepGoodVerdict = password.length >= minLengthForPatternException &&
    uncovered.length >= minUncoveredLength && getObservedAlphabet(uncovered).length >= 2
  const isWeak = password.length < minimumLengthForGood || checks.commonPassword ||
    (patterns.length > 0 && !canKeepGoodVerdict)

  const groups = generationConfiguration
    ? getEnabledCharacterGroups(generationConfiguration)
    : getObservedAlphabet(password)
  const alphabetSize = groups.reduce((size, group) => size + group.length, 0)
  const entropyBits = generationConfiguration
    ? getMinimumRandomBits(password.length, groups)
    : password.length * Math.log2(Math.max(1, alphabetSize))
  const isStrong = checks.length && generationConfiguration !== null && patterns.length === 0 &&
    entropyBits >= minimumRandomBitsForStrong
  const verdict = isWeak ? 'weak' : isStrong ? 'strong' : 'good'

  const bruteForceSeconds = estimateBruteForceSeconds(password.length, alphabetSize)
  return { checks, patterns, verdict, entropyBits, bruteForceSeconds } as const
}
