export default useLocalStorage = () => {
        const localStorageValue = localStorage.getItem('pass_config') || '""'
        const initialConfig: any = JSON.parse(localStorageConfig)
        return (
          initialValue || {
            passwordLength: 16,
            lowerLetters: true,
            upperLetters: true,
            digits: true,
            specialCharacters: true,
          }
        )
    
}
    