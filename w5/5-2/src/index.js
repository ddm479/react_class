import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import YourCounter from './ch07/YourCounter';
import Accommodate from './ch07/Accommodate';
import ToggleTimer from './ch07/ToggleTimer';
import MemoTest from './ch07/MemoTest';
import MemoTest2 from './ch07/MemoTest2';
import MyuseRef from './ch07/MyuseRef';
import MyuseRef2 from './ch07/MyuseRef2';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  
    <MemoTest2/>
  
);
// React.StrictMode로 렌더링시 콘솔 창에 2번 나옴, 제거하고 실행 하면 됨

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
