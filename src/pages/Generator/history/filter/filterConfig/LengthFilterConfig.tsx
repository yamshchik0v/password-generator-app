import { useState, ChangeEvent, memo, useCallback } from 'react'
import styles from '../../history.module.css'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import Select, { SelectChangeEvent } from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import { sliderLength } from '../../../../../components/UI/slider/SliderComponent'
import OutlinedInput from '@mui/material/OutlinedInput'
import { passwordFilters } from '../../../../../utils/types'

type TLengthOp = '>' | '===' | '<' | ''
interface ILengthFilterConfig {
//   selectChange: (e: SelectChangeEvent) => void
//   inputChange: (e: ChangeEvent<HTMLInputElement>) => void
    setFilterConfig: (e: any) => void
}

const LengthFilterConfig = (updateFilterConfig: ILengthFilterConfig) => {
  const [selectValue, setSelectValue] = useState<TLengthOp>('>')
  const [lengthInputValue, setLengthInputValue] = useState<number>()
//   const [lengthConfig, setLengthConfig] = useState<string | null>(null)

//   const handleChanges = useCallback(() => {
//     if (!lengthInputValue || !selectValue) setLengthConfig(null)
//     setLengthConfig(selectValue + lengthInputValue)
//     updateFilterConfig(lengthConfig)
//   }, [selectValue, lengthInputValue])

  function inputBlur(e: React.FocusEvent<HTMLInputElement>) {
    const value = e.target.value === '' ? sliderLength.min : +e.target.value
    if (value < sliderLength.min) {
      setLengthInputValue(sliderLength.min)
    } else if (value > sliderLength.max) {
      setLengthInputValue(sliderLength.max)
    } else {
      setLengthInputValue(value)
    }
  }
  console.log('rerendered')
  return (
    <>
      <FormControl size='small'>
        <InputLabel id='typeSelect'>Length</InputLabel>
       
        <Select
          id='typeSelect'
          onChange={(e: SelectChangeEvent) => setSelectValue(e.target.value as TLengthOp)}
          label='Length'
          value={selectValue}
        >
          <MenuItem value={'>'}>Grater, than</MenuItem>
          <MenuItem value={'==='}>Equal to</MenuItem>
          <MenuItem value={'<'}>Less, than</MenuItem>
        </Select>
      </FormControl>
      <FormControl>
        <OutlinedInput
          className={styles.lengthInput}
          type='number'
          value={lengthInputValue}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setLengthInputValue(+e.target.value)}
          onBlur={inputBlur}
        />
      </FormControl>
    </>
  )
}

export default memo(LengthFilterConfig)
