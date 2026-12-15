import { passwordCharacters } from '../../../utils/password/passwordCharacters'
import FormGroup from '@mui/material/FormGroup'
import FormControlLabel from '@mui/material/FormControlLabel'
import TextField from '@mui/material/TextField'
import SliderComponent from '../../../components/UI/slider/SliderComponent.tsx'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'
import Checkbox from '@mui/material/Checkbox'
import Tooltip from '@mui/material/Tooltip'
import { useAppDispatch, useAppSelector } from '../../../app/hooks.ts'
import { updateConfiguration } from '../../../features/configurationSlice.ts'
import type { RootState } from '../../../app/store.ts'
import { useCallback, useState } from 'react'
import styles from './configurationSection.module.css'
import { sliderLength } from '../../../components/UI/slider/sliderLength'
import { ToggleOn } from '@mui/icons-material'
import { selectIsAllSymbolsDisabled,selectIsAnySymbolDisabled } from '../../../features/selectors.ts'

const characterOptions = [
  { key: 'lowerLetters', label: 'Малые буквы', tooltip: 'a-z' },
  { key: 'upperLetters', label: 'Заглавные буквы', tooltip: 'A-Z' },
  { key: 'digits', label: 'Цифры', tooltip: '0-9' },
  { key: 'specialCharacters', label: 'Спец. символы', tooltip: passwordCharacters.specialCharacters },
] as const

const recommendedConfiguration = {
  passwordLength: sliderLength.recommended,
  lowerLetters: true,
  upperLetters: true,
  digits: true,
  specialCharacters: true,
}

const ConfigurationSection = ({ onLengthChange, onGenerate }: {
  onLengthChange: () => void
  onGenerate: () => void
}) => {
  const configuration = useAppSelector((state: RootState) => state.configuration)
  const dispatch = useAppDispatch()
  const [localValue, setLocalValue] = useState<string | number>(configuration.passwordLength)
  const isConfigurationDisabled: boolean = useAppSelector(selectIsAllSymbolsDisabled)
  const isAnySymbolDisabled: boolean = useAppSelector(selectIsAnySymbolDisabled)
  const isRecommendationMet =
    !isAnySymbolDisabled && configuration.passwordLength >= recommendedConfiguration.passwordLength
  
  function applyLength(value: number) {
    setLocalValue(value)
    if (value === configuration.passwordLength) return

    dispatch(updateConfiguration({ ...configuration, passwordLength: value }))
    onLengthChange()
  }

  function handleSliderChange(_event: Event, value: number | number[]) {
    if (typeof value === 'number') applyLength(value)
  }
  const handlerTextFieldLength = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalValue(e.target.value === '' ? '' : +e.target.value)
  }, [])

  function applyEnteredLength(enteredLength: number) {
    const roundedLength = Number.isFinite(enteredLength) ? Math.round(enteredLength) : sliderLength.min
    applyLength(Math.min(sliderLength.max, Math.max(sliderLength.min, roundedLength)))
  }

  function handleLengthKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key !== 'Enter' || event.nativeEvent.isComposing) return

    event.preventDefault()
    if (!event.repeat) applyEnteredLength(event.currentTarget.valueAsNumber)
  }

  function handleSwitch(event: React.ChangeEvent<HTMLInputElement>) {
    const { name, checked } = event.target
    dispatch(updateConfiguration({ ...configuration, [name]: checked }))
    onGenerate()
  }

  function handleCheckboxKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key !== 'Enter') return

    event.preventDefault()
    if (!event.repeat) event.currentTarget.click()
  }

  function handleEnableButton() {
    dispatch(
      updateConfiguration({
        ...recommendedConfiguration,
        passwordLength: configuration.passwordLength,
      })
    )
    onGenerate()
  }

  function handleGenerateRecommended() {
    setLocalValue(recommendedConfiguration.passwordLength)
    dispatch(updateConfiguration(recommendedConfiguration))
    onGenerate()
  }

  return (
    <Box className={styles.container}>
      <FormGroup>
        <Box className={styles.sliderBox}>
          <TextField
            onChange={handlerTextFieldLength}
            onBlur={(event: React.FocusEvent<HTMLInputElement>) => applyEnteredLength(event.target.valueAsNumber)}
            slotProps={{
              htmlInput: {
                'aria-label': 'Длина пароля',
                'aria-keyshortcuts': 'Enter',
                onKeyDown: handleLengthKeyDown,
              },
            }}
            value={localValue}
            type='number'
            className={styles.textFieldSlider}
          />
          <SliderComponent
            className={styles.slider}
            handleSliderChange={handleSliderChange}
            passwordLength={configuration.passwordLength}
            isDisabled={isConfigurationDisabled}
          />
        </Box>
        <Box className={styles.configurationContainer}>
          {characterOptions.map(({ key, label, tooltip }) => (
            <Tooltip key={key} title={tooltip} placement='bottom' followCursor>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={configuration[key]}
                    onChange={handleSwitch}
                    name={key}
                    inputProps={{ 'aria-keyshortcuts': 'Enter', onKeyDown: handleCheckboxKeyDown }}
                  />
                }
                label={label}
                className={styles.configuration}
              />
            </Tooltip>
          ))}
        </Box>
      </FormGroup>
      <Box className={styles.fastInteraction}>
        <Button variant='contained' disabled={!isAnySymbolDisabled} startIcon={<ToggleOn />} onClick={handleEnableButton}>
          Включить все
        </Button>
        <Button variant='contained' color='secondary' disabled={isRecommendationMet} onClick={handleGenerateRecommended}>
          Рекомендованные
        </Button>
      </Box>
    </Box>
  )
}

export default ConfigurationSection
