// import { useState, useCallback } from 'react'
// import styles from '../history.module.css'
// import IconButton from '@mui/material/IconButton'
// import StarIcon from '@mui/icons-material/Star'
// import FilterAltOffIcon from '@mui/icons-material/FilterAltOff'
// import StarBorderIcon from '@mui/icons-material/StarBorder'
// import Tooltip from '@mui/material/Tooltip'
// import Paper from '@mui/material/Paper'
// import StraightenIcon from '@mui/icons-material/Straighten' // icon length
// import AssessmentOutlinedIcon from '@mui/icons-material/AssessmentOutlined'
// import Button from '@mui/material/Button'
// import LengthFilterConfig from './filterConfig/LengthFilterConfig'
// import { SelectChangeEvent } from '@mui/material/Select'
// import FormControl from '@mui/material/FormControl'
// import InputLabel from '@mui/material/InputLabel'
// import Input from '@mui/material/Input'
// import InputAdornment from '@mui/material/InputAdornment'
// import SearchIcon from '@mui/icons-material/Search'

// interface IHistoryFilterProps {
//   filterConfig: any;
//   setFilterConfig: (filterConfig: IHistoryFilterConfig) => void
// }

// // text?: string
// // length?: string | null
// // strengths?: passwordStrength[]
// // favorite?: boolean
// // from?: string | null
// // to?: string | null

// const HistoryFilter = ({ filterConfig, setFilterConfig }: IHistoryFilterProps) => {
//   const [isLengthInputShown, setIsLengthInputShown] = useState<boolean>(false)
//   const [isStrengthConfigOpen, setIsStrengthConfigOpen] = useState<boolean>(false)
//   const [timeConfig, setTimeConfig] = useState<string>('')

//   const handleSelectChange = useCallback(
//     (e: SelectChangeEvent) => {
//       setFilterConfig({ ...filterConfig, length: e.target.value })
//     },
//     [filterConfig, setFilterConfig]
//   )

//   return (
//     <Paper className={styles.historyFilter}>
//       <Paper>
//         <FormControl variant='standard'>
//           <InputLabel htmlFor='input-with-icon-adornment'>With a start adornment</InputLabel>
//           <Input
//             id='input-with-icon-adornment'
//             endAdornment={
//               <InputAdornment position='end'>
//                 <SearchIcon />
//               </InputAdornment>
//             }
//           />
//         </FormControl>
//       </Paper>
//       <Paper>
//         <IconButton onClick={() => setFilterConfig(defaultFilterConfig)}>
//           <Tooltip title='Clear filter' placement='top' followCursor>
//             <FilterAltOffIcon
//               className={
//                 JSON.stringify(filterConfig) === JSON.stringify(defaultHistoryFilterConfig) ? styles.activeFilter : ''
//               }
//             />
//           </Tooltip>
//         </IconButton>
//       </Paper>
//       <Paper>
//         <Tooltip title='Favorite' placement='top' followCursor>
//           <IconButton onClick={() => setFilterConfig({ ...filterConfig, isFavorite: !filterConfig.isFavorite })}>
//             {filterConfig.isFavorite ? <StarIcon className={styles.star} /> : <StarBorderIcon />}
//           </IconButton>
//         </Tooltip>
//       </Paper>
//       <Paper className={styles.lengthSelect}>
//         <Tooltip title='Length' placement='top' followCursor>
//           <IconButton onClick={() => setIsLengthInputShown(!isLengthInputShown)}>
//             <StraightenIcon />
//           </IconButton>
//         </Tooltip>
//         {isLengthInputShown && <LengthFilterConfig setFilterConfig={setFilterConfig} />}
//       </Paper>
//       <Paper>
//         <Tooltip title='Strength' placement='top' followCursor>
//           <IconButton onClick={() => setIsStrengthConfigOpen(!isStrengthConfigOpen)}>
//             <AssessmentOutlinedIcon />
//           </IconButton>
//         </Tooltip>
//         {isStrengthConfigOpen && (
//           <>
//             <Button>1</Button>
//           </>
//         )}
//       </Paper>
//     </Paper>
//   )
// }

// export default HistoryFilter
