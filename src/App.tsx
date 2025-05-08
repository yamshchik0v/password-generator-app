import { BrowserRouter, Routes, Route, Navigate } from 'react-router'
import { useState } from 'react'
import './App.css'
import Login from './pages/Login'
import { Generator } from './pages/Generator'
import ProtectedRoute from './components/ProtectedRoute'
// добавить:
// настройки интерфейса пользователя
// для истории и избранного отображать цвет пароля в зависимости от его сложности
// // – кнопку копирования пароля в поле ввода
// – список с историей паролей, каждый раз добавлять новый пароль в историю при генерации, удалить пароль
// – уведомление о копировании в буфер
// - функцию копирования каждого пароля по клику
// – полоску оценки сложности пароля 100 (слабый/средний/хороший/идеальный) и написать функцию оценки пароля
// – логику favorites
// – three.js react 3д пароль
// лк и роутинг


function App() {
  const [isUserLoggedIn, setIsUserLoggedIn] = useState<boolean>(false)
  
  return (
    <BrowserRouter>
      <Routes>
        <Route 
          path="/login" 
          element={
            isUserLoggedIn ? (
              <Navigate to="/generator" replace />
            ) : (
              <Login setIsUserLoggedIn={setIsUserLoggedIn} />
            )
          } 
        />
        <Route 
          path="/generator" 
          element={
            <ProtectedRoute isAuthenticated={isUserLoggedIn}>
              <Generator />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="*" 
          element={
            <Navigate to={isUserLoggedIn ? "/generator" : "/login"} replace />
          } 
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
