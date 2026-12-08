import { passwordElement } from '../../../../utils/types'
import { useAppDispatch } from '../../../../app/hooks'
import { deleteFromHistory, toggleFavorite } from '../../../../features/historySlice'
import copyToClipboard from '../../../../utils/copyToClipboard'
import Paper from '@mui/material/Paper'
import ClearIcon from '@mui/icons-material/Clear'
import StarIcon from '@mui/icons-material/Star'
import IconButton from '@mui/material/IconButton'
import StarBorderIcon from '@mui/icons-material/StarBorder'
import Box from '@mui/material/Box'
import Tooltip from '@mui/material/Tooltip'
import styles from '../history.module.css'

interface IHistoryElementProps {
  pass: passwordElement
  copiedId: number | null
  setCopiedId: (id: number) => void
}

const HistoryItem = ({ pass, copiedId, setCopiedId }: IHistoryElementProps) => {
  const dispatch = useAppDispatch()

  const handleToggleFavorite = (pass: passwordElement) => (e: React.MouseEvent) => {
    e.stopPropagation()
    dispatch(toggleFavorite(pass))
  }
  const handleClick = (pass: passwordElement) => (e: React.MouseEvent) => {
    e.stopPropagation()
    setCopiedId(pass.id)
    copyToClipboard(pass.password)
  }
  const handleDelete = (pass: passwordElement) => (e: React.MouseEvent) => {
    if (pass.favorite) {}
    e.stopPropagation()
    dispatch(deleteFromHistory(pass))
  }
  return (
      <Paper
        component={'li'} key={pass.id} className={styles.item} onClick={handleClick(pass)}
      >
        <Tooltip title='Length' placement='top' followCursor>
        <Box component='span' sx={{ bgColor: 'primary'}} className={styles.lengthElem}>{pass.password.length}</Box>
        </Tooltip>
        <Tooltip title={`${copiedId === pass.id ? 'Copied!' : 'Click to copy'}`} placement='top' followCursor>
         
          <p>{pass.password}</p>
        </Tooltip>
        <Box className={styles.iconContainer}>
          <Tooltip title='Delete' placement='top' followCursor>
            <IconButton disableRipple onClick={handleDelete(pass)} >
              <ClearIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title='Favorite' placement='top' followCursor>
          <IconButton disableRipple onClick={handleToggleFavorite(pass)}>
            {pass.favorite ? (
              <StarIcon className={styles.star}/>
            ) : (
              <StarBorderIcon />
            )}
            </IconButton>
          </Tooltip>
        </Box>
      </Paper>
  )
}
export default HistoryItem
