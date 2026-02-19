import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import Clock from './ch04/Clock';
import TimeSale from './ch04/TimeSale';
import reportWebVitals from './reportWebVitals';

setInterval(() => {
  const root = ReactDOM.createRoot(document.getElementById("root"));
  root.render(
    <React.StrictMode>
      <TimeSale />
    </React.StrictMode>
  );
}, 1000);