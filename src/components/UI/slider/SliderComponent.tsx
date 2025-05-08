import { Slider } from '@mui/material'

interface ISliderComponentProps {
  passwordLength: number
  sliderChangeHandler: (_e: Event, value: number | number[], _activeThumb: number) => void
}

interface mark {
  value: number
  label: string
}
const marks: mark[] = [
  {
    value: 8,
    label: '',
  },
  {
    value: 16,
    label: '',
  },
  {
    value: 24,
    label: '',
  },
]

function valuetext(value: number): string {
  return `${value}`
}

const SliderComponent = ({ passwordLength, sliderChangeHandler }: ISliderComponentProps) => {
  return (
    <Slider
      sx={{ width: '100%' }}
      min={marks[0].value}
      max={marks[marks.length - 1].value}
      defaultValue={16}
      aria-label="Password length"
      getAriaValueText={valuetext}
      marks={marks}
      color="info"
      valueLabelDisplay="auto"
      value={passwordLength}
      name="passwordLength"
      onChange={sliderChangeHandler}
    />
  )
}

export default SliderComponent
