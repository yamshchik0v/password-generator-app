export interface ServiceLinkInfo {
  href: string
  label: string
  service: 'mail' | 'telegram' | 'github'
}

export const authorLinks: readonly ServiceLinkInfo[] = [
  { href: 'mailto:sashayamschik0v@gmail.com', label: 'Написать автору', service: 'mail' },
  { href: 'https://t.me/sashayamshchik0v', label: 'Telegram автора', service: 'telegram' },
  { href: 'https://github.com/yamshchik0v', label: 'GitHub автора', service: 'github' },
]

export const passwordDictionaryLink: ServiceLinkInfo = {
  href: 'https://github.com/danielmiessler/SecLists/blob/master/Passwords/Common-Credentials/100k-most-used-passwords-NCSC.txt',
  label: 'Исходный список NCSC на GitHub',
  service: 'github',
}
