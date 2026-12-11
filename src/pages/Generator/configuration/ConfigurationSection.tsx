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
import { sliderLength } from '../../../components/UI/slider/SliderComponent.tsx'
import { ToggleOn } from '@mui/icons-material'
import { selectIsAllSymbolsDisabled,selectIsAnySymbolDisabled } from '../../../features/selectors.ts'

const ConfigurationSection = ({ onSliderChange }: { onSliderChange: () => void }) => {
  const configuration = useAppSelector((state: RootState) => state.configuration)
  const dispatch = useAppDispatch()
  const [localValue, setLocalValue] = useState<string | number>(configuration.passwordLength)
  const isConfigurationDisabled: boolean = useAppSelector(selectIsAllSymbolsDisabled)
  const isAnySymbolDisabled: boolean = useAppSelector(selectIsAnySymbolDisabled)
  
  function handleSliderChange(_event: Event, value: number | number[]) {
    if (typeof value !== 'number' || value === configuration.passwordLength) return
    setLocalValue(value)
    dispatch(updateConfiguration({ ...configuration, passwordLength: value }))
    onSliderChange()
  }
  const handlerTextFieldLength = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalValue(e.target.value === '' ? '' : +e.target.value)
  }, [])

  const handleBlur = useCallback(
    (e: React.FocusEvent<HTMLInputElement>) => {
      const value = e.target.value === '' ? sliderLength.min : +e.target.value
      if (value < sliderLength.min) {
        dispatch(updateConfiguration({ ...configuration, passwordLength: sliderLength.min }))
        setLocalValue(sliderLength.min)
      } else if (value > sliderLength.max) {
        dispatch(updateConfiguration({ ...configuration, passwordLength: sliderLength.max }))
        setLocalValue(sliderLength.max)
      } else {
        dispatch(updateConfiguration({ ...configuration, passwordLength: value }))
        setLocalValue(value)
      }
    },
    [configuration, dispatch]
  )

  const handleSwitch = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, checked } = e.target
      dispatch(updateConfiguration({ ...configuration, [name]: checked }))
    },
    [configuration, dispatch]
  )
  const handleEnableButton = () => {
    dispatch(
      updateConfiguration({
        ...configuration,
        lowerLetters: true,
        upperLetters: true,
        digits: true,
        specialCharacters: true,
      })
    )
  }

  return (
    <Box className={styles.container}>
      <FormGroup>
        <Box className={styles.sliderBox}>
          <TextField
            onChange={handlerTextFieldLength}
            onBlur={handleBlur}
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
          <Tooltip title='a-z' placement='bottom' followCursor>
            <FormControlLabel
              control={<Checkbox checked={configuration.lowerLetters} onChange={handleSwitch} name='lowerLetters' />}
              label='Малые буквы'
              className={styles.configuration}
            />
          </Tooltip>
          <Tooltip title='A-Z' placement='bottom' followCursor>
            <FormControlLabel
              control={<Checkbox checked={configuration.upperLetters} onChange={handleSwitch} name='upperLetters' />}
              label='Заглавные буквы'
              className={styles.configuration}
            />
          </Tooltip>
          <Tooltip title='0-9' placement='bottom' followCursor>
            <FormControlLabel
              control={<Checkbox checked={configuration.digits} onChange={handleSwitch} name='digits' />}
              label='Цифры'
              className={styles.configuration}
            />
          </Tooltip>
          <Tooltip title={'!@#$%^&*()-_=+[]{};:\'"\\|,<>./?`~'} placement='bottom' followCursor>
            <FormControlLabel
              control={
                <Checkbox checked={configuration.specialCharacters} onChange={handleSwitch} name='specialCharacters' />
              }
              label='Спец. символы'
              className={styles.configuration}
            />
          </Tooltip>
        </Box>
      </FormGroup>
        <Box className={styles.fastInteraction}>
          <Button variant='contained' disabled={!isAnySymbolDisabled} startIcon={<ToggleOn />} onClick={handleEnableButton}>
            Включить все
          </Button>
        </Box>
    </Box>
  )
}

export default ConfigurationSection
