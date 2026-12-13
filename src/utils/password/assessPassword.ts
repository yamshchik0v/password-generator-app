import { checkPasswordComposition } from './checkPasswordComposition'
import { findPasswordPatterns } from './findPasswordPatterns'
import { getEnabledCharacterGroups } from './passwordCharacters'
import type { pwConfiguration } from './types'

const minimumLengthForGood = 8
const minimumRandomBitsForStrong = 60

function getMinimumRandomBits(length: number, configuration: pwConfiguration): number {
  const groups = getEnabledCharacterGroups(configuration)
  if (groups.length === 0) return 0

  // The generator chooses a group first. Characters in the smallest group are the most likely.
  const smallestGroupSize = Math.min(...groups.map((group) => group.length))
  return length * Math.log2(groups.length * smallestGroupSize)
}

export function assessPassword(password: string, generationConfiguration: pwConfiguration | null = null) {
  const checks = checkPasswordComposition(password)
  if (!checks) return null

  const patterns = findPasswordPatterns(password)
  const isWeak = password.length < minimumLengthForGood || checks.commonPassword || patterns.length > 0
  const isStrong = checks.length && generationConfiguration !== null &&
    getMinimumRandomBits(password.length, generationConfiguration) >= minimumRandomBitsForStrong
  const verdict = isWeak ? 'weak' : isStrong ? 'strong' : 'good'

  return { checks, patterns, verdict } as const
}
