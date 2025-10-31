import React from "react";
import {Link, useLocation} from 'react-router-dom';
import {useTheme} from '../../contexts/ThemeContext';
import './Menu.css';
function Menu() {
    const {isDarkMode} = useTheme();
    const location = useLocation();
    const menuItems = [
        {path: '/', label: 'Главная'},
        {path: '/about', label: 'О проекте'},
        {path: '/counter', label: 'Счетчик Redux'}
    ];
    return (
        <nav className={`menu ${isDarkMode ? 'menu--dark': 'menu--light'}`}>
            <h2 className="menu__title">Навигация</h2>
            {menuItems.map(item => (
                <Link
                key={item.path}
                to={item.path}
                className={`menu__item ${location.pathname === item.path ? 'menu__item--active' : ''} ${isDarkMode ? 'menu__item--dark' : 'menu__item--light'}`}>
                    {item.label}
                </Link>
            ))}
        </nav>
    );
}
export default Menu;