const commonPasswords = new Set([
  '123456',
  '12345678',
  '123456789',
  '1234567890',
  '111111',
  '000000',
  'qwerty',
  'qwerty123',
  'abc123',
  'password',
  'password123',
  'password123!',
  'admin',
  'admin123',
  'letmein',
  'welcome',
  'iloveyou',
])

export function isCommonPassword(password: string): boolean {
  return commonPasswords.has(password.toLowerCase())
}
