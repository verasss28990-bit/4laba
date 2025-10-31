import React, {useState, useEffect} from 'react';
import {useTheme} from '../contexts/ThemeContext';
function About() {
    const [timer, setTimer] = useState(0);
    const {isDarkMode} = useTheme();
    useEffect(() => {
        console.log('Таймер запущен');
        const interval = setInterval(() => {
            setTimer(prev => prev + 1);
        }, 1000);
        return () => {
            clearInterval(interval);
            console.log('Таймер очищен - компонент размонтирован');     
        };
    },[]);
    return (
        <div>
            <h2 className="content__title">О проекте</h2>
            <p>Демонстрационное React приложение</p>
            <div className = "example-section">
                <h3>Пример useEffect с очисткой:</h3>
                <p>Таймер работает:{timer} секунд</p>
                <p>При переходе на друггую страницу таймер будет очищен</p>
            </div>
            <div className="feature-list">
                <h3>Реализованные функции:</h3>
                <ul>
                    <li>Context API для переключения темы</li>
                    <li>React Router для навигации</li>
                    <li>Redux для управления состоянием</li>
                    <li>useState и useEffect хуки</li>
                    <li>Обработка монтирования/размонтирования</li>
                </ul>
            </div>
        </div>
    );
}
export default About;