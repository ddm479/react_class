import React, { useState } from "react";
import Greeting from "./Greeting"; // 인사말텍스트 컴포넌트
import LoginButton from "./LoginButton"; // 로그인버튼 컴포넌트
import LogoutButton from "./LogoutButton"; // 로그아웃버튼 컴포넌트
import "./LoginControl.css";

function LoginControl() {
    const [isLoggedIn, setIsLoggedIn] = useState(false); // 로그인 상태 state변수
    const handleLoginClick = () => { setIsLoggedIn(true); } // 로그인 클릭
    const handleLogoutClick = () => { setIsLoggedIn(false); } // 로그아웃 클릭

    let button; // 엘리먼트 변수
    // 로그인 여부에 따라서 button을 결정함
    if(isLoggedIn){
        button = <LogoutButton onClick={handleLogoutClick}/>; // 로그인하면
    } else {
        button = <LoginButton onClick={handleLoginClick}/>; // 로그아웃 하면
    }

    return (
        <div className="login">
            <Greeting isLoggedIn={isLoggedIn}/> {button}
        </div>
    ); // 엘리먼트 변수를 사용해서 조건부 렌더링함 
}
export default LoginControl;
