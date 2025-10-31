import React from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import './Header.css';
function Header() {
    const {isDarkMode, toggleTheme} = useTheme();
    return (
        <header className={`header ${isDarkMode ? 'header--dark':'header--light'}`}>
            <h1 className="header__title">React Приложение</h1>
            <p className="header__subtitle">React с Context, Router и Redux</p>
            <button 
                className={`theme-toggle ${isDarkMode ? 'theme-toggle--dark': 'theme-toggle--light'}`}
                onClick={toggleTheme}>
                {isDarkMode ? '☀️ Светлая тема' : '🌙 Тёмная тема'}
                </button>
        </header>
    );
}
export default Header;