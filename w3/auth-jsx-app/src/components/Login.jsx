import React from "react";

function Login() {
    return (
        <div>  
            <h1>로그인</h1>
            <hr></hr>
            <form>
                <p className="text"/><strong></strong>사용자 ID : <input type="text" value="이메일을 넣으세요"></input>
                <p className="text"/>비밀번호 : <input type="text" value="영숫자를혼합하여"></input><input type="submit" value="완료"></input>
            </form>
        </div>


    );
}

export default Login;