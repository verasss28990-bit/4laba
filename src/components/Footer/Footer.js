import React from 'react';
import {useTheme} from '../../contexts/ThemeContext';
import './Footer.css';
function Footer() {
    const {isDarkMode} = useTheme();
    const currentYear = new Date().getFullYear();
    return(
        <footer className={`footer ${isDarkMode ? 'footer--dark':'footer--light'}`}>
            <p className="footer__text">
                &copy;{currentYear} React Приложение.
            </p>
        </footer>
    );
}
export default Footer;