import AutoAwesomeOutlined from '@mui/icons-material/AutoAwesomeOutlined'
import GitHub from '@mui/icons-material/GitHub'
import MailOutline from '@mui/icons-material/MailOutline'
import ShieldOutlined from '@mui/icons-material/ShieldOutlined'
import Telegram from '@mui/icons-material/Telegram'
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Stack,
  Typography,
} from '@mui/material'
import { alpha } from '@mui/material/styles'
import { passwordCharacters, recommendedPasswordLength } from '../../utils/password/passwordCharacters'
import { passwordShortcuts } from '../../utils/password/passwordShortcuts'
import KeyboardKey from '../UI/keyboard/KeyboardKey'
import KeyboardShortcut from '../UI/keyboard/KeyboardShortcut'
import HelpSection from './HelpSection'
import HelpLink from './HelpLink'
import styles from './HelpDialog.module.css'

const characterGroups = [
  { label: 'Строчные латинские буквы', symbols: passwordCharacters.lowerLetters },
  { label: 'Прописные латинские буквы', symbols: passwordCharacters.upperLetters },
  { label: 'Цифры', symbols: passwordCharacters.digits },
  { label: 'Спецсимволы', symbols: passwordCharacters.specialCharacters },
]

export default function HelpDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      aria-labelledby='app-help-title'
      fullWidth
      maxWidth='sm'
      scroll='paper'
      slotProps={{
        paper: {
          className: styles.paper,
          sx: theme => ({
            '--help-bar-bg': alpha(theme.palette.common.black, theme.palette.mode === 'dark' ? 0.18 : 0.07),
            '--help-link-color': theme.palette.text.secondary,
            '--help-link-bg': theme.palette.action.hover,
            '--help-link-radius': `${theme.shape.borderRadius * 1.5}px`,
            '--help-focus-color': theme.palette.primary.main,
            '--help-link-transition': theme.transitions.create(
              ['color', 'background-color', 'border-color', 'transform', 'box-shadow'],
              { duration: theme.transitions.duration.shortest }
            ),
          }),
        },
      }}
    >
      <DialogTitle id='app-help-title' className={styles.bar}>
        Справка по приложению
      </DialogTitle>
      <DialogContent dividers tabIndex={0} className={styles.content}>
        <Stack spacing={2.25} divider={<Divider flexItem />}>
          <Typography variant='body2'>
            Приложение помогает быстро создать пароль, проверить его надёжность и понять, что влияет на оценку. Оно
            предназначено для повседневных задач пользователей и системных администраторов.
          </Typography>

          <HelpSection title='Генерация и допустимые символы' icon={<AutoAwesomeOutlined color='primary' />}>
            <Typography variant='body2'>
              Задайте длину и включите нужные группы. Для каждой позиции приложение случайно выбирает одну из включённых
              групп, затем символ внутри неё. Случайные числа предоставляет браузер через{' '}
              <code>crypto.getRandomValues()</code>.
            </Typography>
            <Stack component='dl' spacing={0.5} className={styles.characterList}>
              {characterGroups.map(({ label, symbols }) => (
                <Box key={label}>
                  <Typography component='dt' variant='body2' fontWeight={600}>
                    {label}
                  </Typography>
                  <Typography component='dd' variant='body2' className={styles.characterSymbols}>
                    <code>{symbols}</code>
                  </Typography>
                </Box>
              ))}
            </Stack>
            <Typography variant='body2'>
              Этот алфавит применяется и при ручном вводе, и при вставке. Поле отклоняет кириллицу, пробелы и другие
              символы вне набора. Латиница подходит для сервисов, которые ограничивают использование кириллицы в
              паролях.
            </Typography>
          </HelpSection>

          <HelpSection title='Локальная проверка' icon={<ShieldOutlined color='primary' />}>
            <Typography variant='body2'>
              Генерация и оценка выполняются в браузере. Пароли не отправляются на сервер и не сохраняются в истории.
              Браузер запоминает длину, выбранные группы и тему.
            </Typography>
            <Typography variant='body2'>
              Оценка одинакова для сгенерированного, введённого и вставленного пароля. Чек-лист проверяет длину, группы
              символов, повторы, последовательности, клавиатурные цепочки и даты. Совпадение всей строки со списком
              распространённых паролей без учёта регистра даёт вердикт «Слабый».
            </Typography>
            <Typography variant='body2'>
              Короткий список доступен сразу. В фоне загружается расширенный список NCSC из SecLists с 97&nbsp;416
              записями после очистки. Когда он готов, приложение перепроверяет пароль в поле.
            </Typography>
            <Box>
              <HelpLink
                href='https://github.com/danielmiessler/SecLists/blob/master/Passwords/Common-Credentials/100k-most-used-passwords-NCSC.txt'
                label='Исходный список NCSC на GitHub'
                icon={<GitHub fontSize='small' />}
                service='github'
              />
            </Box>
          </HelpSection>

          <HelpSection title='Энтропия и вердикт'>
            <Typography variant='body2'>
              Энтропия в карточке — оценка случайности в битах при равновероятном выборе символов. Приложение умножает
              длину пароля на <code>log₂(A)</code>, где <code>A</code> — суммарный размер групп, представленных в
              пароле. Например, для 16 цифр <code>A</code> равно 10, поэтому получается около 53 бит.
            </Typography>
            <Typography variant='body2'>
              Для вердикта «Надёжный» приложение требует не менее {recommendedPasswordLength} символов, от 60 бит по
              этой модели и отсутствие обнаруженных шаблонов и совпадений со списком. Пароль из 16 цифр без выявленных
              шаблонов получит оценку «Хороший».
            </Typography>
          </HelpSection>

          <HelpSection title='Как рассчитывается время перебора'>
            <Typography variant='body2'>
              При длине <code>L</code> и алфавите из <code>A</code> символов модель даёт <code>Aᴸ</code> вариантов.
              Приложение делит половину этого числа на условную скорость в 1 трлн попыток в секунду и показывает среднее
              время перебора.
            </Typography>
            <Typography variant='body2'>
              Расчёт предполагает равновероятный выбор символов и перебор без учёта шаблонов. Реальное время зависит от
              того, как сервис хранит пароли, ограничивает ли он попытки входа и насколько предсказуем сам пароль.
            </Typography>
          </HelpSection>

          <HelpSection title='Горячие клавиши'>
            {Object.entries(passwordShortcuts).map(([action, { keys, description }]) => (
              <Typography key={action} variant='body2'>
                <KeyboardShortcut keys={keys} /> — {description}.
              </Typography>
            ))}
            <Typography variant='body2'>
              Нажимайте <KeyboardKey>Tab</KeyboardKey>, чтобы перейти к нужному элементу. Затем нажмите{' '}
              <KeyboardKey>Enter</KeyboardKey>: на кнопке он выполняет действие, на флажке переключает настройку, в поле
              длины подтверждает значение, а в поле пароля создаёт новый пароль.
            </Typography>
            <Typography variant='body2'>
              В основном окне нажатие допустимого символа переводит фокус в поле пароля и добавляет этот символ. При
              редактировании другого поля ввод остаётся в нём.
            </Typography>
          </HelpSection>

          <HelpSection title='Автор'>
            <Typography variant='body2'>Алесандр Ямщиков</Typography>
            <Box className={styles.contacts}>
              <HelpLink
                href='mailto:sashayamschik0v@gmail.com'
                label='Написать автору'
                icon={<MailOutline fontSize='small' />}
                service='mail'
              />
              <HelpLink
                href='https://t.me/sashayamshchik0v'
                label='Telegram автора'
                icon={<Telegram fontSize='small' />}
                service='telegram'
              />
              <HelpLink
                href='https://github.com/yamshchik0v'
                label='GitHub автора'
                icon={<GitHub fontSize='small' />}
                service='github'
              />
            </Box>
          </HelpSection>
        </Stack>
      </DialogContent>
      <DialogActions className={styles.bar}>
        <Button variant='contained' onClick={onClose}>
          Закрыть
        </Button>
      </DialogActions>
    </Dialog>
  )
}
