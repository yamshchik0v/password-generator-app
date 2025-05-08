import { useState } from 'react'
import Chip from '@mui/material/Chip'
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
type historyPassword = {
  id: number
  timestamp: number
  password: string
}
type historyList = historyPassword[]

const HistorySection = () => {
  const [historyPasswordsList, setHistoryPasswordsList] = useState<historyList>([
    { id: 1, timestamp: 1743244855611, password: '2CAyK10wUY6' },
  ])

  const handleDelete = (passwordToDelete: string) => (e: React.MouseEvent) => {
    setHistoryPasswordsList( historyPasswordsList.filter(pass => pass.password !== passwordToDelete) )
  }
  return (
    <List>
      {historyPasswordsList.map(pass => (
        <ListItem key={pass.id}>
         <Chip variant='outlined' size='small' label={pass.password} onDelete={handleDelete(pass.password)} />
        </ListItem>
      ))}
    </List>
  )
}

export default HistorySection
