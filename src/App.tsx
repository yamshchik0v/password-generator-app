import { ThemeProvider, CssBaseline } from '@mui/material'
import './App.css'
import { Generator } from './pages/Generator/Generator'
import { useAppSelector } from './app/hooks'
import { RootState } from './app/store'
import { darkTheme, lightTheme } from './theme'
/**
добавить:
    // # настройки интерфейса пользователя
    - тема по умолчанию
    - длина истории
    - минимальная и максимальная длина пароля
    - 
    
    // # для истории и избранного отображать цвет пароля в зависимости от его сложности
    // + кнопку копирования пароля в поле ввода
    // # функцию смены темы
    Доделать:
    >> функцию копирования пароля 
      // * Кнопка рядом с инпутом, где создается пароль
      + При нажатии на пароль в избранном
      + При нажатии на пароль в истории
      + уведомление о копировании пароля
      // # для каждого элемента сделать модуль стилей
      // # добавить историю паролей
      
      // # добавить 
    // + # функцию истории паролей
    >> функцию избранных паролей
    >> функцию оценки сложностей пароля ([0;10])
    >> роутинг по страницам
      + Генератор
      + История паролей
      + Аналитика паролей
      + Помощь    
    + оценка сложности пароля
    
    предварительно, итоговый объект пароля должен выглять так:
      { 
        id: 1 | type number
        password: '&u){b8BVZ$2' | type string
        difficulty: 5 | type number [0,1,2,3,4] [easy, ..., hard]
        favorite: false | type boolean [false, true]
        timestamp: 1746874699546 | type number
      }
 */

function App() {
  const mode = useAppSelector((state: RootState) => state.theme.mode)
  const theme = mode === 'light' ? lightTheme : darkTheme

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline/>
      <Generator />
    </ThemeProvider>
  )
}

export default App
