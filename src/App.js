import React from "react";
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import { ThemeProvider } from "./contexts/ThemeContext";
import {Provider} from 'react-redux';
import {store} from './store/store';
import Header  from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Menu from "./components/Menu/Menu";
import Content from "./components/Content/Content";
import Home from "./pages/Home";
import About from "./pages/About";
import Counter from "./pages/Counter";
import './App.css'
function App() {
    return (
        <Provider store={store}>
            <ThemeProvider>
                <Router>
                    <div className = "app" >
                        <Header />
                        <div className="main-container">
                            <Menu />
                            <Content>
                                <Routes>
                                    <Route path = "/" element={<Home />} />
                                    <Route path = "/about" element = {<About />} />
                                    <Route path = "/counter" element = {<Counter />} />
                                </Routes>
                            </Content>
                        </div>
                        <Footer />
                    </div>
                </Router>
            </ThemeProvider>
        </Provider>
    );
}
export default App;