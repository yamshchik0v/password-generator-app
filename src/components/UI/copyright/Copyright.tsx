import Box from '@mui/material/Box'
import type { BoxProps } from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { authorLinks } from '../../../app/links'
import ServiceLink from '../links/ServiceLink'
import styles from './Copyright.module.css'

type CopyrightProps = Pick<BoxProps, 'component' | 'className' | 'sx'>

const Copyright = ({ component = 'div', className, sx }: CopyrightProps) => {
  return (
    <Box component={component} className={className ? `${styles.container} ${className}` : styles.container} sx={sx}>
      <Typography variant='body2' className={styles.label}>
        Author: Aleks Yamshchikov 2025
      </Typography>
      {authorLinks.map(link => (
        <ServiceLink key={link.href} link={link} compact />
      ))}
    </Box>
  )
}

export default Copyright
