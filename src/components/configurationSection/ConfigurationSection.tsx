import { Checkbox, FormGroup, FormControlLabel} from '@mui/material'
import { useState } from 'react'
import { Configuration, onConfigurationChange } from '../../helpers/types.ts'
import SliderComponent from '../UI/slider/SliderComponent.tsx'
import Grid2 from '@mui/material/Grid2'
import Box from '@mui/material/Box'

interface IConfigurationSectionProps {
  onConfigurationChange: onConfigurationChange
  configuration: Configuration
}

const ConfigurationSection = ({ onConfigurationChange, configuration}: IConfigurationSectionProps) => {
  const [passwordLength, setPasswordLength] = useState<number>(configuration.passwordLength)
  const [lowerLetters, setLowerLetters] = useState<boolean>(configuration.lowerLetters)
  const [upperLetters, setUpperLetters] = useState<boolean>(configuration.upperLetters)
  const [digits, setDigits] = useState<boolean>(configuration.digits)
  const [specialCharacters, setSpecialCharacters] = useState<boolean>(configuration.specialCharacters)
  function updateConfiguration(newConfig: Configuration) {
    onConfigurationChange(newConfig)
  }
  function sliderChangeHandler(_e: Event, value: number | number[]) {
    if (typeof value === 'number') {
      const newConfig = {...configuration}
      newConfig.passwordLength = value
      setPasswordLength(value)
      updateConfiguration(newConfig)
    }
  }

  function checkBoxChangeHandler(e: React.ChangeEvent<HTMLInputElement>) {
    const newConfig = {...configuration}
    switch (e.target.name) {
      case 'lowerLetters':
        newConfig.lowerLetters = e.target.checked
        break
      case 'upperLetters':
        newConfig.upperLetters = e.target.checked
        break
      case 'digits':
        newConfig.digits = e.target.checked
        break
      case 'specialCharacters':
        newConfig.specialCharacters = e.target.checked
        break
      default:
        console.warn('Error! Unknown input:', e.target.name)
        break
    }
    setLowerLetters(newConfig.lowerLetters)
    setUpperLetters(newConfig.upperLetters)
    setDigits(newConfig.digits)
    setSpecialCharacters(newConfig.specialCharacters)
    updateConfiguration(newConfig)
  }

  return (
    <>
      <Box sx={{ width: '100%'}}>
        <FormGroup>
          <Grid2 sx={{ display: 'flex', alignItems: 'center', gap: '1rem'}}>
            <Box sx={{width: '2rem' }}>{passwordLength}</Box>
            <SliderComponent sliderChangeHandler={sliderChangeHandler} passwordLength={passwordLength} /></Grid2>
          <FormControlLabel
            control={<Checkbox checked={lowerLetters} onChange={checkBoxChangeHandler} name="lowerLetters" />}
            label="a-z"
          />
          <FormControlLabel
            control={<Checkbox checked={upperLetters} onChange={checkBoxChangeHandler} name="upperLetters" />}
            label="A-Z"
          />
          <FormControlLabel
            control={<Checkbox checked={digits} onChange={checkBoxChangeHandler} name="digits" />}
            label="0-9"
          />
          <FormControlLabel
            control={<Checkbox checked={specialCharacters} onChange={checkBoxChangeHandler} name="specialCharacters" />}
            label="Special characters"
          />
        </FormGroup>
      </Box>
    </>
  )
}

export default ConfigurationSection
