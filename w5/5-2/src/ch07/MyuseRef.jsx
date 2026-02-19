import React, { useState, useRef } from "react";
function MyuseRef() {
    const [renderer, setRenderer] = useState(0); // State변수, 값이 변경되면 재렌더링
    const countRef = useRef(0); // Ref변수, 값이 변경되어도 재렌더링 발생하지 않음
    let countVar = 0; // 변수, 재렌더링이 일어날때마다 0으로 초기화, 값이 변경되어도 재렌더링 발생하지 않음

    const doRendering = () => {
        setRenderer(renderer + 1);
        console.log("state변수: ", renderer); // 비동기여서 변경 값이 바로 나타나진 않음
    };
    const increaseRef = () => {
        countRef.current = countRef.current + 1;
        console.log("ref변수: ", countRef.current);
    };
    const increaseVar = () => {
        countVar = countVar + 1;
        console.log("변수: ", countVar);
    };
    
    return (
        <div>
            <button onClick={doRendering}> state변수+ (렌더링) </button> {renderer} <br />
            <button onClick={increaseRef}> Ref변수+ </button> {countRef.current} <br />
            <button onClick={increaseVar}> 변수+ </button> {countVar}
        </div>
    ); // 렌더링에 영향을 받는 곳은 여기의 변수 값
}
export default MyuseRef;
// Ref변수는 객체 구조 {current: 값}