import { Box, Divider, Typography } from '@mui/material'
import {Configuration} from '../helpers/types'
import ConfigurationSection from './configurationSection/ConfigurationSection'
import HistorySection from './UI/historySection/historySection'
interface ISidebarProps {
    onConfigurationChange:  (c: Configuration) => void
    configuration: Configuration
}
const Sidebar = ({onConfigurationChange, configuration}: ISidebarProps) => {
  return (
    <Box sx={{position:'absolute', top: 20, left: 0, bottom: '2rem', width: 260, borderRadius: '0 1.5rem 1.5rem 0', height: '100% - 40px', padding: '30px 25px', bgcolor: '#EEEEEE'}}>
      <Typography variant='h6' color='#4E4E4E' sx={{textAlign:'left'}}>Configuration</Typography>
      <Divider sx={{bgcolor:'#4E4E4E', margin: '.5rem 0'}}></Divider>
      <ConfigurationSection onConfigurationChange={onConfigurationChange} configuration={configuration} />
      <Typography variant='h6' color='#4E4E4E' sx={{textAlign:'left'}}>History</Typography>
      <Divider sx={{bgcolor:'#4E4E4E', margin: '.5rem 0'}}></Divider>
      <HistorySection/>
    </Box>
  )
}

export default Sidebar