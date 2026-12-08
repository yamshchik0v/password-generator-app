import FormGroup from '@mui/material/FormGroup'
import FormControlLabel from '@mui/material/FormControlLabel'
import TextField from '@mui/material/TextField'
import SliderComponent from '../../../components/UI/slider/SliderComponent.tsx'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'
import Checkbox from '@mui/material/Checkbox'
import Tooltip from '@mui/material/Tooltip'
import Paper from '@mui/material/Paper'
import { useAppDispatch, useAppSelector } from '../../../app/hooks.ts'
import { updateConfiguration } from '../../../features/configurationSlice.ts'
import type { RootState } from '../../../app/store.ts'
import { useCallback, useState } from 'react'
import styles from './configurationSection.module.css'
import { sliderLength } from '../../../components/UI/slider/SliderComponent.tsx'
import { ToggleOff, ToggleOn } from '@mui/icons-material'

const ConfigurationSection = () => {
  const configuration = useAppSelector((state: RootState) => state.configuration)
  const dispatch = useAppDispatch()
  const [localValue, setLocalValue] = useState<string | number>(configuration.passwordLength)

  const handleSliderChange = useCallback(
    (_e: Event, value: number | number[], _activeThumb: number) => {
      if (typeof value === 'number') {
        setLocalValue(value)
        dispatch(updateConfiguration({ ...configuration, passwordLength: value }))
      }
    },
    [configuration, dispatch]
  )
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

  const handleDisableButton = () => {
    dispatch(
      updateConfiguration({
        ...configuration,
        lowerLetters: false,
        upperLetters: false,
        digits: false,
        specialCharacters: false,
      })
    )
  }

  return (
    <Paper className={styles.container}>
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
          />
        </Box>
        <Box className={styles.fastInteraction}>
          <Button variant='outlined' startIcon={<ToggleOn />} onClick={handleEnableButton}>
            Enable all
          </Button>
          <Button variant='outlined' color='secondary' startIcon={<ToggleOff />} onClick={handleDisableButton}>
            Disable all
          </Button>
        </Box>
        <Box className={styles.configurationContainer}>
          <Tooltip title='a-z' placement='bottom' followCursor>
            <FormControlLabel
              control={<Checkbox checked={configuration.lowerLetters} onChange={handleSwitch} name='lowerLetters' />}
              label='Lower letters'
              className={styles.configuration}
            />
          </Tooltip>
          <Tooltip title='A-Z' placement='bottom' followCursor>
            <FormControlLabel
              control={<Checkbox checked={configuration.upperLetters} onChange={handleSwitch} name='upperLetters' />}
              label='Upper letters'
              className={styles.configuration}
            />
          </Tooltip>
          <Tooltip title='0-9' placement='bottom' followCursor>
            <FormControlLabel
              control={<Checkbox checked={configuration.digits} onChange={handleSwitch} name='digits' />}
              label='Digits'
              className={styles.configuration}
            />
          </Tooltip>
          <Tooltip title={'!@#$%^&*()-_=+[]{};:\'"\\|,<>./?`~'} placement='bottom' followCursor>
            <FormControlLabel
              control={
                <Checkbox checked={configuration.specialCharacters} onChange={handleSwitch} name='specialCharacters' />
              }
              label='Special characters'
              className={styles.configuration}
            />
          </Tooltip>
        </Box>
      </FormGroup>
    </Paper>
  )
}

export default ConfigurationSection
