import Box from '@mui/material/Box'

export default function KeyboardKey({ children }: { children: string }) {
  return (
    <Box
      component='kbd'
      sx={{
        display: 'inline-block',
        px: 0.4,
        border: 1,
        borderColor: 'rgba(127, 127, 127, 0.4)',
        borderRadius: 0.5,
        bgcolor: 'rgba(0, 0, 0, 0.18)',
        fontSize: '0.8em',
        whiteSpace: 'nowrap',
      }}
    >
      {children}
    </Box>
  )
}
