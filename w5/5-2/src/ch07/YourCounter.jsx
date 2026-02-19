import React, { useState, useEffect } from 'react';
function YourCounter() {
    const [count, setCount] = useState(0);
    const incrementCount = () => {
        setCount(count + 1);
        // 콘솔 창에 state 변수가 바뀌어도 바로 바뀐 값이 안 나오는 이유는 비동기이기 떄문이다.
        console.log(count);  // 함수안에서는 {count}의 형태로 안 써도 되는지 확인(테스트) => return 안에있을때 {}안에 js사용
    }; // state변수가 바뀌면 재렌더링이 된다. Ref변수(객체변수)는 바뀌어도 재렌더링이 안됨
    useEffect(() => {
        document.title = `You clicked ${count} times`;
        console.log("useEffect함수: " + count + "-th Click");
        console.log(count); // 위에 거 테스트용도
    }); // 유형 A, 컴포넌트가 업데이트(렌더링)될 때마다, 이펙트함수가 호출된다.
    // componentDidUpdate()와 같은 느낌 -> state가 변경될 때 마다 호출됨 

    return (
        <div>
            <p>You clicked {count} times</p>
            <button onClick={incrementCount} >Click me</button>
        </div>
    )
}
export default YourCounter;