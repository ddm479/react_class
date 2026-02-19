import React, { useEffect, useState } from "react";
import Greeting from "./Greeting"; // 인사말 텍스트 컴포넌트
import LoginButton from "./LoginButton"; // 로그인 버튼 컴포넌트
import LogoutButton from "./LogoutButton"; // 로그아웃 버튼 컴포넌트
import "./LoginControlA.css";

function LoginControlA() {
    const [isLoggedIn, setIsLoggedIn] = useState(false); // 로그인 상태 state변수
    const [count, setCount] = useState(0); // 버튼 클릭 횟수 state변수
    const [id, setID] = useState("");  // id 값 저장

    const handleLoginClick = () => {
        setIsLoggedIn(true);
        setCount(count + 1); // 버튼 클릭 횟수 증가
        setID("") // 초기화
    } // 로그인 클릭

    const handleLogoutClick = () => {
        setIsLoggedIn(false);
        setCount(count + 1); // 버튼 클릭 횟수 증가
    } // 로그아웃 클릭


    const handleChange = (event) => {
        setID(event.target.value); // input의 값 id에 저장
    }

    useEffect(() => {
        console.log("isLoggedIn?: ", isLoggedIn, "버튼 클릭 횟수: ", count);
    }, [count]); // count의 값이 변경될 때마다 이펙트함수가 호출됨

    let button; // 엘리먼트 변수
    // 로그인 여부에 따라서 button을 결정함
    if (isLoggedIn) {
        button = <LogoutButton onClick={handleLogoutClick} />; // 로그인하면
    } else {
        button = <LoginButton onClick={handleLoginClick} />; // 로그아웃 하면
    }

    return (
        <div>
            <div className="login">
                <Greeting isLoggedIn={isLoggedIn} />
                {!isLoggedIn && <input onChange={handleChange} />}{button}
                {/* 로그아웃인 경우에만 input 나타냄*/}
            </div>
            {!isLoggedIn && <div>{id}</div>} 
            {/* 로그아웃인 경우에만 id 입력값 출력*/}
        
        </div>

        /*
        <div className="login">
            <Greeting isLoggedIn={isLoggedIn}/> {button}
        </div>
        */
        // <Input isLoggedIn={isLoggedIn} onChange={handleChange}/>

    ); // 엘리먼트 변수를 사용해서 조건부 렌더링함 
}
export default LoginControlA;
