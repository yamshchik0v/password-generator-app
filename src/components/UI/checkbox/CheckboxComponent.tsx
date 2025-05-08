import React from 'react'
import { Checkbox, FormControlLabel } from '@mui/material'

interface IChecboxGroupProps {
  checked: boolean
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  name: string
  label: string
}

const CheckboxComponent = ({ checked, onChange, name, label }: IChecboxGroupProps) => {
  return <FormControlLabel control={<Checkbox checked={checked} onChange={onChange} name={name} />} label={label} />
}

export default CheckboxComponent
