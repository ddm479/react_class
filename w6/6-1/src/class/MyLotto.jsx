import React, { useRef } from "react";
function MyLotto() {
    const numOfLotto = useRef(1); // ref 변수는 객체변수 current는 numOfLotto의 속성 값 
    // 5-2 17참고
    const handler = (str, event) => {
        console.log(numOfLotto.current.toString() + "회차 " + str + event.target.value);
        // numOfLotto.current의 값을문자열로 변환한다.
        numOfLotto.current = numOfLotto.current + 1;
    }; 
    // 렌더링 유발이 필요 없으므로 Ref 변수를 사용함 
    return (
        <button
            value="홍길동"
            onClick={(event) => handler("당첨자: ", event)}>
            당첨자확인
        </button>
    ); // 파라미터가 2개 이상이면 반드시 화살표 함수로 함수선언 형식으로 호출해야함
}
export default MyLotto;
