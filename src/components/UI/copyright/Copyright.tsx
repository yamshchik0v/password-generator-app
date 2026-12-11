import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import MailIcon from '@mui/icons-material/Mail'
import TelegramIcon from '@mui/icons-material/Telegram'
import Link from '@mui/material/Link'

interface CopyrightProps {
  sx?: React.CSSProperties
}
export const Copyright = ({ sx }: CopyrightProps) => {
  return (
    <Box
      sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '.5rem', marginTop: '2rem', ...sx }}
    >
      <Typography
        variant='body2'
        component='footer'
        sx={{
          fontSize: '.7rem',
          fontFamily: "'Courier New', Courier, monospace",
          fontWeight: 600,
          opacity: 0.3,
        }}
      >
        Author: Aleks Yamshchikov 2025
      </Typography>
      <Link href='mailto:sashayamschik0v@gmail.com' target='_blank' rel='noopener noreferrer'>
        <MailIcon
          sx={{
            opacity: 0.3,
            fontSize: '.8rem',
            cursor: 'pointer',
            transition: 'opacity 0.3s',
            '&:hover': { opacity: 0.5 },
          }}
        />
      </Link>
      <Link href='https://t.me/sashayamshchik0v' target='_blank' rel='noopener noreferrer'>
        <TelegramIcon
          sx={{
            opacity: 0.3,
            fontSize: '.9rem',
            cursor: 'pointer',
            transition: 'opacity 0.3s, color 0.3s',
            '&:hover': { opacity: 1, color: '#27B0EE' },
          }}
        />
      </Link>
    </Box>
  )
}
