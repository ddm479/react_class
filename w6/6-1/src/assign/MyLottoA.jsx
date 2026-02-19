import React, { useRef, useEffect } from "react";
function MyLottoA() {
    const numOfLotto = useRef(1); // ref 변수는 객체변수 current는 numOfLotto의 속성 값, 5-2 17참고
    // 이벤트 핸들러
    const handler = (str, event) => {
        console.log(numOfLotto.current.toString() + "회차 " + str + event.target.value);
        alert(numOfLotto.current.toString() + "회차 " + str + event.target.value);
        // numOfLotto.current의 값이 숫자이기 때문에 문자열로 변환한다.
        numOfLotto.current = numOfLotto.current + 1;
    };
    // 컴포넌트가 업데이트(렌더링) 될 때마다 이펙트 함수가 호출된다.
    useEffect(() => {  console.log(">>> 렌더링되었습니다. !!!");});

    // 마운트, 언마운트 될 때 이펙트 함수가 호출된다.
    useEffect(() => {
        console.log(">>> 마운트되었습니다 !!!");
        return () => { 
            // 컴포넌트가 마운트 해제되기 전에 실햄됨
            console.log(">>> 언마운트되었습니다 !!!"); 
        }
    }, []);
    
    
    return (
        <button
            value="홍길동"
            onClick={(event) => handler("당첨자: ", event)}>
            당첨자확인
        </button>
    ); // 파라미터가 2개 이상이면 반드시 화살표 함수로 함수선언 형식으로 호출해야함
}
export default MyLottoA;
