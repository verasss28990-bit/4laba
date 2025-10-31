import React, {useState, useEffect} from 'react';
import { useTheme } from '../contexts/ThemeContext';
function Home() {
    const [count, setCount] = useState(0);
    const [message, setMessage] = useState('');
    const {isDarkMode} = useTheme();
    useEffect(() => {
        console.log('Компонент Home смонтирован');
        setMessage('Добро пожаловать!');
        return () => {console.log('Компонент Home будет размонтирован');};
    }, []);
    useEffect(() => {
        document.title = `Счетчик: ${count} - React приложения`;
        return () => {document.title = 'React приложение';};
    }, [count]);
    return(
        <div>
            <h2 className="content__title">Главная страница</h2>
            <p>{message}</p>
            <div className = "example-section">
                <h3>Пример использования useState:</h3>
                <div className="counter">
                    <button onClick={() => setCount(count -1)}>-</button>
                    <span>Счетчик:{count}</span>
                    <button onClick={() => setCount(count + 1)}>+</button>
                </div>
                <button onClick={() => setCount(0)}>Сбросить</button>
            </div>
            <div className="example-section">
                <h3>Пример использования useEffect:</h3>
                <p>Заголовок страницы обновляется при изменении счетчика</p>
                <p>Проверьте вкладку браузера - там отображается текущее значение</p>
            </div>
        </div>
    );
}
export default Home;