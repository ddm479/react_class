import React, { useState } from "react";
import "./myStyle.css";

const RealtimeText = () => {
    const [who, setWho] = useState("");
    const [myText, setText] = useState("");

    const onChange = (e) => {
        setWho((who) => document.getElementById("myWho").value); // 아래에 실시간 출력, e.target.value로 하면 setWho와 setText가 같이 onChange에 묶여있기 때문에 같은 값을 출력함
        setText(document.getElementById("myInputText").value); // 실시간 출력 javascript방식
    };

    const onReset = (e) => {
        setWho(""); // state변수를 초기화 (즉, ""로)
        setText(""); // state변수를 초기화 (즉, ""로)
    };
    return (
        <div className="frame1">
            <div>
                글쓴이: {" "}
                <input onChange={onChange} value={who} id="myWho" size="8" maxlength="8" /> {" "}
                글내용:{" "}
                <input onChange={onChange} value={myText} id="myInputText" size="45" maxlength="45" /> {" "}
                <button onClick={onReset}>지우기</button>
                <hr />
                <div>
                    <span id="who"> {who} </span> <span id="text"> {myText} </span>
                </div>
            </div>
        </div>
    );
};
export default RealtimeText