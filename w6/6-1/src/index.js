import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

import MyButton from './class/MyButton';
import Toggle from './class/Toggle';
import EventParam from './class/EventParam';
import LoginControl from './class/ex4/LoginControl';

import ToggleA from './assign/ToggleA';
import MyLottoA from './assign/MyLottoA';
import LoginControlA from './assign/ex4/LoginControlA';
import LoginControlWithInline from './class/ex4/LoginControlWithInline';
import MyLotto from './class/MyLotto';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <LoginControlWithInline />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
