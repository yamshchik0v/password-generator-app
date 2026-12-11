import Bolt from '@mui/icons-material/Bolt'
import DesktopWindows from '@mui/icons-material/DesktopWindows'
import Key from '@mui/icons-material/Key'
import ShieldOutlined from '@mui/icons-material/ShieldOutlined'
import Typography from '@mui/material/Typography'
import styles from './generatorBenefits.module.css'

const benefits = [
  {
    title: 'Безопасность',
    description: 'Случайный пароль, созданный по рекомендациям по длине и набору символов, сложнее подобрать перебором.',
    Icon: ShieldOutlined,
  },
  {
    title: 'Удобство',
    description: 'Создавайте пароли мгновенно и бесплатно.',
    Icon: Bolt,
  },
  {
    title: 'Локальная генерация',
    description: 'Пароль создаётся в браузере на вашем устройстве. Сервис никуда его не отправляет и не хранит на сервере.',
    Icon: DesktopWindows,
  },
  {
    title: 'Простая интеграция',
    description: 'Скопируйте пароль в свой менеджер паролей, чтобы хранить его вместе с другими паролями и управлять ими в одном месте.',
    Icon: Key,
  },
]

export default function GeneratorBenefits() {
  return (
    <ul className={styles.list}>
      {benefits.map(({ title, description, Icon }) => (
        <li key={title} className={styles.item}>
          <Icon color='primary' aria-hidden='true' sx={{ fontSize: '2.5rem', maxWidth: 'none'}} />
          <Typography component='h2' variant='subtitle1' fontWeight={600}>
            {title}
          </Typography>
          <Typography variant='body2' color='text.secondary'>
            {description}
          </Typography>
        </li>
      ))}
    </ul>
  )
}
