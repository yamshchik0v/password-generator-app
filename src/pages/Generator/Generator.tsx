import Sidebar from '../../components/Sidebar/Sidebar'
import ConfigurationSection from './configuration/ConfigurationSection'
import Divider from '@mui/material/Divider'
import HistoryBar from './history/HistoryBar'
import Box from '@mui/material/Box'
import GenerateBar from './bar/GenerateBar'

export const Generator = () => {
  return (
    <Box>
      <Sidebar />
      <Box component={'section'} sx={{maxWidth: 500, m: '0 auto'}}>
        <GenerateBar />
        <ConfigurationSection />
      </Box>
      <Divider />
      <HistoryBar />
    </Box>
  )
}
