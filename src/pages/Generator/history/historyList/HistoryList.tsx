import { useState } from 'react'
import { passwordHistory } from '../../../../utils/types'
import HistoryItem from '../historyItem/HistoryItem'
import styles from '../history.module.css'

interface IHistoryListProps {
  history: passwordHistory
}
const HistoryList = ({ history }: IHistoryListProps) => {
  const [copiedId, setCopiedId] = useState<number | null>(null)
  return (
    <>
        <ul className={styles.list}>
          {history.map(pass => (
            <HistoryItem pass={pass} key={pass.id} copiedId={copiedId} setCopiedId={setCopiedId} />
          ))}
        </ul>
    </>
  )
}

export default HistoryList
