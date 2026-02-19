import React, { useState, useEffect } from "react";
import useCounter from "./useCounter";
const MAX_CAPACITY = 10; // 정원 10명
function Accommodate(props) {
    const [isFull, setIsFull] = useState(false);
    const [count, increaseCount, decreaseCount] = useCounter(0); // 커스텀 훅
    useEffect(() => { 
        console.log(`=== 1. useEffect(f): 정원초과? ${isFull}`); 
    }); // 유형 A, 컴포넌트가 업데이트(렌더링)될 때마다, 이펙트함수가 호출된다.

    useEffect(() => {
        console.log("=== 2. useEffect(f,[ ]) mount 호출됨"); // mount
        return () => { 
            // 컴포넌트가 마운트 해제되기 전에 실햄됨
            console.log("=== 4. useEffect(f,[ ]) unmount 호출됨"); 
        };
        // useEffect() 내부에서 return을 하게 되면 unmount의 효과가 있다
    }, []); // 유형 B(빈 배열 있는 경우), 컴포넌트가 mount, unmount될 때 한번씩만 이펙트함수가 호출됨

    useEffect(() => {
        setIsFull(count >= MAX_CAPACITY);
        console.log(`=== 3. useEffect(f, [count]) : 입장인원 ${count}`);
    }, [count]); // 유형 C(의존성 배열이 있는 경우), 의존성 배열의 값이 변경될때마다 이펙트함수가 호출됨, 여기선 count의 값이 변경될때마다 호출됨

    return (
        <div style={{ padding: 16 }}>
            <p>{`정원10명중 총 ${count}명 수용했습니다.`}</p>
            <button onClick={increaseCount}  disabled={isFull}> 입장 </button>
            <button onClick={decreaseCount}> 퇴장 </button>
            {isFull && <p style={{ color: "red" }}>정원이 가득찼습니다.</p>}
        </div>
    );
}
export default Accommodate;