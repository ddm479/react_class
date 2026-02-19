import React, { useState, useMemo } from "react";
function MemoTest() {
    const [number, setNumber] = useState(0);
    const [dark, setDark] = useState(false);
    const doubleNumber = useMemo(() => { return cpuload(number); }, [number]);
    // 의존성 배열의 변수(number)가 바뀌면 렌더링 될 때 콜백함수 실행됨
    const themeStyles = {
        backgroundColor: dark ? "black" : "white",
        color: dark ? "white" : "black"
    };
    return (
        <div>
            <input type="number" value={number} onChange={(e) => setNumber(parseInt(e.target.value))} />
            <button onClick={() => setDark((dark) => !dark)}>Change Theme</button> 
            <div style={themeStyles}> {doubleNumber} </div>
        </div>
        // 버튼 클릭해서 렌더링 되더라도 number의 값이 바뀌지 않으면 useMemo()의 콜백함수는 실행되지 않고 이전에 저장된 결과값이 바로 리턴됨
    );
}
function cpuload(num) { // 시간이 오래걸리는 cpuload 함수
    console.log("cpuload 함수 호출됨");
    for (let i = 0; i < 30000000; i++) { } // 원본은 0 이 9개이지만 내 컴을 위해7개로,

    return num * 2;
}
export default MemoTest;