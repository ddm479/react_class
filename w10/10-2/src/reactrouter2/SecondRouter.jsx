import React from 'react';
import { BrowserRouter, Route, Routes, Link } from "react-router-dom";
import './SecondRouter.css';
import Home from './Home';
import About from './About';
import BookRoutes from './BookRoutes';
import NotFound from './NotFound';
function SecondRouter() {
    return (
        <BrowserRouter>
            <nav>
                <Link to={'/'} className="item"> Home </Link>
                <Link to={'/about'} className="item"> About </Link>
                <Link to='/books' className="item"> Books </Link>
            </nav>
            <Routes>
                <Route path="*" element={<NotFound />} />
                <Route path='/' element={<Home />} />
                <Route path='about' element={<About />} />
                <Route path='/books/*' element={<BookRoutes />} />  
            </Routes>
        </BrowserRouter>
    )
}
export default SecondRouter;