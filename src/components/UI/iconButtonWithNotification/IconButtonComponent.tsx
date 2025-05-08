import React from 'react'
import InputAdornment from '@mui/material/InputAdornment'
import IconButton, { IconButtonProps } from '@mui/material/IconButton'

interface IIconButtonComponent extends IconButtonProps {
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void
  children: React.ReactNode
}
const IconButtonComponent = ({ onClick, children, ...rest }: IIconButtonComponent) => {
  return (
    <InputAdornment position="end">
      <IconButton aria-label="Copy generated password" sx={{ flexGrow: 1 }} onClick={onClick} {...rest}>
        {children}
      </IconButton>
    </InputAdornment>
  )
}

export default IconButtonComponent
