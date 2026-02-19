import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import PassingCount from './class/PassingCount';
// import PassingCount from './assign/PassingCount';
import Calculator from './class/Temperature/Calculator';
import DialogPage from './assign/Dialog/DialogPage';
import ProfileCard from './class/ProfileCard'; // p 태그에 css가 있어서 PassingCounter에 영향을 끼침

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <PassingCount />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
