import React from "react";
import "./Toolbar.css";
function Toolbar(props) {
    const { isLoggedIn, onClickLogin, onClickLogout } = props; 
    // props(객체)에서 받아오기
    return (
        <div id="wrapper">
            {isLoggedIn && <span id="greeting">환영합니다!</span>} 
            {isLoggedIn ? (<button onClick={onClickLogout}>로그아웃</button>)
                : (<button onClick={onClickLogin}>로그인</button>)}
        </div>
    );
    /*
        {isLoggedIn && <span id="greeting">환영합니다!</span>} 이런거 사용할 때
        {}를 사용해서 묶어주고 <div> </div>로도 묶어주자
    */

}
export default Toolbar;