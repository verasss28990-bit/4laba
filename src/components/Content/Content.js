import React from 'react';
import {useTheme} from '../../contexts/ThemeContext';
import './Content.css';
function Content({children}) {
    const {isDarkMode} = useTheme();
    return (
        <main className={`content ${isDarkMode ? 'content--dark' : 'content--light'}`}>
            <div className="content__container">
                {children}
            </div>
        </main>
    );
}
export default Content;