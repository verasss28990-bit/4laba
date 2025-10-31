import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, reset } from '../store/reducers/counterReducer';
import { useTheme } from '../contexts/ThemeContext';

function Counter() {
  const count = useSelector(state => state.counter.count);
  const dispatch = useDispatch();
  const { isDarkMode } = useTheme();

  return (
    <div>
      <h2 className="content__title">Redux Счетчик</h2>
      <div className="redux-counter">
        <h3>Текущее значение: {count}</h3>
        <div className="counter-controls">
          <button 
            className="counter-btn"
            onClick={() => dispatch(decrement())}
          >
            -1
          </button>
          <button 
            className="counter-btn reset"
            onClick={() => dispatch(reset())}
          >
            Сброс
          </button>
          <button 
            className="counter-btn"
            onClick={() => dispatch(increment())}
          >
            +1
          </button>
        </div>
        <p>Этот счетчик использует Redux Toolkit для глобального управления состоянием</p>
      </div>
    </div>
  );
}

export default Counter;