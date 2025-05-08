import React, { useEffect, useState } from 'react'
import passwordGenerator from '../helpers/passwordGenerator/passwordGenerator'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'
import { Configuration } from '../helpers/types'
import TextFieldComponent from '../components/UI/textfield/TextFieldComponent'
import Sidebar from '../components/Sidebar'
import { password, passwordElement, passwordHistory } from '../helpers/types'
import { Login } from '@mui/icons-material'

export const Generator = () => {
  const [passwordString, setPasswordString] = useState<password>('')
  const [passwordHistory, setPasswordHistory] = useState<passwordHistory>(() => {
    const localStorageHistory = localStorage.getItem('pass_config') || '""'
    const initialHistory: passwordElement[] = [
      { id: 1, password: 'asdzxc1234.', timestamp: 1741564994689, favorite: true },
      { id: 2, password: '09876hjmcz#', timestamp: 1741263224689, favorite: false },
    ]
    return initialHistory
  })

  const [configuration, setConfiguration] = useState<Configuration>(() => {
    const localStorageConfig = localStorage.getItem('pass_config') || '""'
    const initialConfig: Configuration = JSON.parse(localStorageConfig)
    return (
      initialConfig || {
        passwordLength: 16,
        lowerLetters: true,
        upperLetters: true,
        digits: true,
        specialCharacters: true,
      }
    )
  })

  useEffect(() => {
    localStorage.setItem('pass_config', JSON.stringify(configuration))
    // localStorage.setItem('pass_saved', JSON.stringify())
    // localStorage.setItem('pass_history', JSON.stringify())
  }, [configuration])

  const onConfigurationChange = (newConfig: Configuration): void => {
    setConfiguration(newConfig)
  }

  function textFieldOnChange(e: React.ChangeEvent<HTMLInputElement>) {
    setPasswordString(e.target.value)
  }
  function handleGenerate() {
    setPasswordString(passwordGenerator(configuration))
  }

  return (
    <>
      <Sidebar onConfigurationChange={onConfigurationChange} configuration={configuration}></Sidebar>
      <Box
        sx={{
          position: 'absolute',
          bottom: '50%',
          left: '50%',
          transform: 'translate(-50%,-50%)',
          borderRadius: '1.5rem',
          padding: '30px 25px',
          bgcolor: '#EEEEEE',
        }}
      >
        <TextFieldComponent onChange={textFieldOnChange} value={passwordString} />
      </Box>
      <Button
        sx={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          borderRadius: '5rem',
          minWidth: 225,
          bgcolor: '#0088D1',
          color: '#ffffff',
          fontSize: '2rem',
        }}
        onClick={handleGenerate}
      >
        Generate
      </Button>
    </>
  )
}
