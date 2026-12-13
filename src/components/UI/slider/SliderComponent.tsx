import { Slider } from '@mui/material'
import { sliderLength } from './sliderLength'

interface ISliderComponentProps {
  passwordLength: number
  handleSliderChange: (_e: Event, value: number | number[], _activeThumb: number) => void
  className?: string
  isDisabled?: boolean
}
interface mark {
  value: number
  label: string
}

const marks: mark[] = [
  {
    value: sliderLength.min,
    label: '',
  },
  {
    value: sliderLength.recommended,
    label: '',
  },
  {
    value: sliderLength.max,
    label: '',
  },
]

function valuetext(value: number): string {
  return `${value}`
}

const SliderComponent = ({ passwordLength, handleSliderChange, isDisabled = false, className }: ISliderComponentProps) => {
  return (
    <Slider
      min={sliderLength.min}
      max={sliderLength.max}
      defaultValue={sliderLength.recommended}
      aria-label="Password length"
      getAriaValueText={valuetext}
      marks={marks}
      valueLabelDisplay="auto"
      value={passwordLength}
      name="passwordLength"
      onChange={handleSliderChange}
      className={className}
      disabled={isDisabled}
    />
  )
}

export default SliderComponent
