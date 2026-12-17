import BadgeOutlined from '@mui/icons-material/BadgeOutlined'
import Bolt from '@mui/icons-material/Bolt'
import DesktopWindows from '@mui/icons-material/DesktopWindows'
import FolderSpecialOutlined from '@mui/icons-material/FolderSpecialOutlined'
import GppMaybeOutlined from '@mui/icons-material/GppMaybeOutlined'
import Key from '@mui/icons-material/Key'
import KeyboardOutlined from '@mui/icons-material/KeyboardOutlined'
import LockResetOutlined from '@mui/icons-material/LockResetOutlined'
import PasswordOutlined from '@mui/icons-material/PasswordOutlined'
import PhonelinkLockOutlined from '@mui/icons-material/PhonelinkLockOutlined'
import ShieldOutlined from '@mui/icons-material/ShieldOutlined'
import VisibilityOffOutlined from '@mui/icons-material/VisibilityOffOutlined'
import VpnKeyOutlined from '@mui/icons-material/VpnKeyOutlined'
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Divider, Stack, Tooltip, Typography } from '@mui/material'
import type { TooltipProps } from '@mui/material/Tooltip'
import InformationSection from '../UI/sections/InformationSection'
import styles from './PasswordRecommendationsDialog.module.css'

const recommendations = [
  {
    title: 'Создавайте длинные и сложные пароли.',
    text: 'Используйте не менее 12 символов, а лучше — 16 и более. Комбинируйте заглавные и строчные буквы, цифры и специальные символы.',
    Icon: PasswordOutlined,
  },
  {
    title: 'Не используйте личную информацию.',
    text: 'Избегайте имён, фамилий, дат рождения, номеров телефонов, почтовых индексов и других сведений о себе, особенно если они доступны в интернете.',
    Icon: BadgeOutlined,
  },
  {
    title: 'Избегайте простых комбинаций.',
    text: 'Не используйте распространённые слова, последовательности символов и клавиатурные шаблоны, например: 123456, qwerty, asdfghjkl или password.',
    Icon: KeyboardOutlined,
  },
  {
    title: 'Используйте уникальный пароль для каждого аккаунта.',
    text: 'Если один из сервисов столкнётся с утечкой данных, ваши остальные аккаунты останутся защищёнными от входа с использованием этого пароля.',
    Icon: VpnKeyOutlined,
  },
  {
    title: 'Никогда и никому не сообщайте свои пароли.',
    text: 'Сотрудникам службы поддержки и системным администраторам не требуется ваш пароль для решения технических проблем или восстановления доступа к аккаунту.',
    Icon: VisibilityOffOutlined,
  },
  {
    title: 'Будьте осторожны с подозрительными ссылками и файлами.',
    text: 'Не переходите по сомнительным ссылкам, не скачивайте файлы из непроверенных источников и избегайте пиратского программного обеспечения. Они могут содержать вредоносные программы, способные похитить ваши пароли.',
    Icon: GppMaybeOutlined,
  },
  {
    title: 'Своевременно меняйте пароли.',
    text: 'Незамедлительно меняйте пароль при подозрении на взлом, утечке данных или обнаружении подозрительной активности в аккаунте.',
    Icon: LockResetOutlined,
  },
  {
    title: 'Используйте менеджеры паролей.',
    text: 'Они позволяют безопасно хранить и создавать сложные пароли. Не храните пароли в незащищённых текстовых файлах, заметках, переписках, записных книжках или на бумажных стикерах.',
    Icon: FolderSpecialOutlined,
  },
  {
    title: 'Включите двухфакторную аутентификацию (2FA).',
    text: 'Это дополнительный уровень защиты, который помогает предотвратить несанкционированный доступ к аккаунту, даже если злоумышленник узнает ваш пароль. Используйте приложения для подтверждения входа, например Google Authenticator или Microsoft Authenticator.',
    Icon: PhonelinkLockOutlined,
  },
]

const benefits = [
  {
    title: 'Надёжные пароли',
    text: 'Случайный пароль, созданный по рекомендациям по длине и набору символов, сложнее подобрать перебором.',
    Icon: ShieldOutlined,
  },
  {
    title: 'Быстро и бесплатно',
    text: 'Создавайте пароли мгновенно и бесплатно.',
    Icon: Bolt,
  },
  {
    title: 'Локальная генерация',
    text: 'Пароль создаётся в браузере на вашем устройстве. Сервис никуда его не отправляет и не хранит на сервере.',
    Icon: DesktopWindows,
  },
  {
    title: 'Копирование в менеджер паролей',
    text: 'Скопируйте пароль в свой менеджер паролей, чтобы хранить его вместе с другими паролями и управлять ими в одном месте.',
    Icon: Key,
  },
]

const tooltipSlotProps: TooltipProps['slotProps'] = {
  popper: { popperOptions: { strategy: 'fixed' } },
}

export default function PasswordRecommendationsDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      aria-labelledby='password-recommendations-title'
      fullWidth
      maxWidth='md'
      scroll='paper'
      slotProps={{ paper: { className: styles.dialog } }}
    >
      <DialogTitle id='password-recommendations-title' className={styles.bar}>
        Рекомендации по паролям
      </DialogTitle>
      <DialogContent dividers tabIndex={0} className={styles.content}>
        <section className={styles.benefits} aria-label='Преимущества генератора'>
          <ul className={`${styles.list} ${styles.benefitList}`}>
            {benefits.map(({ title, text, Icon }) => (
              <Tooltip key={title} title={text} placement='bottom' slotProps={tooltipSlotProps} describeChild arrow>
                <li className={styles.benefit} tabIndex={0}>
                  <Icon color='primary' className={styles.benefitIcon} />
                  <Typography component='span' variant='subtitle2'>{title}</Typography>
                </li>
              </Tooltip>
            ))}
          </ul>
        </section>
        <section aria-labelledby='password-recommendations-topics'>
          <Typography component='h2' variant='h6' id='password-recommendations-topics' className={styles.recommendationsHeading}>
            Как защитить аккаунты
          </Typography>
          <Stack
            component='ul'
            spacing={2.25}
            divider={<Divider component='li' role='presentation' aria-hidden='true' flexItem />}
            className={styles.recommendations}
          >
            {recommendations.map(({ title, text, Icon }) => (
              <InformationSection key={title} component='li' heading='h3' title={title} icon={<Icon color='primary' />}>
                <Typography variant='body2'>{text}</Typography>
              </InformationSection>
            ))}
          </Stack>
        </section>
      </DialogContent>
      <DialogActions className={styles.bar}>
        <Button variant='contained' onClick={onClose}>
          Закрыть
        </Button>
      </DialogActions>
    </Dialog>
  )
}
