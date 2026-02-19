import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import CommentList from "./ch05/CommentList";
import AirbnbList from './assign/AirbnbList';
import MovieList from './assign/MovieList';
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <MovieList />
  </React.StrictMode>
);
