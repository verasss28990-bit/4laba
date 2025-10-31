import React, {createContext, useState, useContext} from 'react';
const ThemeContext = createContext();
export const ThemeProvider = ({children}) => {
    const [isDarkMode, setIsDarkMode] = useState(false);
    const toggleTheme = () => {setIsDarkMode(prevMode => !prevMode);};
    const theme = {isDarkMode, toggleTheme};
    return ( <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>);
};
export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context){
        throw new Error('useTheme must be used within ThemeProvider');
    }
    return context;
};
