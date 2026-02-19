import React, { useState } from "react";
import Greeting from "./Greeting"; // 인사말텍스트 컴포넌트
import LoginButton from "./LoginButton"; // 로그인버튼 컴포넌트
import LogoutButton from "./LogoutButton"; // 로그아웃버튼 컴포넌트

function LoginControlWithInline() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const handleLoginClick = () => setIsLoggedIn(true);
    const handleLogoutClick = () => setIsLoggedIn(false);
    return (
        <div>
            <Greeting isLoggedIn={isLoggedIn} />
            {isLoggedIn ? (<LogoutButton onClick={handleLogoutClick} />)
                : (<LoginButton onClick={handleLoginClick} />)}
        </div>
    ); // 인라인 조건처리, 6-1 예제 4 와 구성은 같다.
}
export default LoginControlWithInline;
