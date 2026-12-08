import { useAppSelector } from '../../../app/hooks'
import { RootState } from '../../../app/store'
import HistoryList from './historyList/HistoryList'
import styles from './history.module.css'
import { useHistoryFilter } from '../../../hooks/useHistoryFilter'
// import HistoryFilter from './filter/HistoryFilter'
import Box from '@mui/material/Box'

const HistoryBar = () => {
  const history = useAppSelector((state: RootState) => state.history)
  const { filteredHistory, filterConfig, setFilterConfig } = useHistoryFilter(history)

  if (history.length)
    return (
      <Box className={styles.historyBar}>
        <h3 className={styles.title}>History</h3>
        {/* <HistoryFilter filterConfig={filterConfig} setFilterConfig={setFilterConfig} /> */}
        <HistoryList history={filteredHistory} />
      </Box>
    )
  else return <Box component='p' className={styles.nothing}>History here. <br /> No any passwords yet 🥹</Box>
}

export default HistoryBar
