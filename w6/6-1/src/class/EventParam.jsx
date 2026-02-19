import React from "react";
function EventParam() {
    const onClickHandler = (event) => alert(event.target.value);
    return (
        <button
            value={"아닙니다!"}
            onClick={(event) => onClickHandler(event)}>
            맞습니까?
        </button>
    ); 
    // 이벤트 객체 1개만 파라미터로 넘기는 경우 반드시 화살표함수로 함수선언 형식으로 호출해야함
    /*
        <button
            value={"아닙니다!"}
            onClick={onClickHandler}>
            맞습니까?
        </button>
        // 이렇게 해도 상관 없는 듯
    */
}
export default EventParam;
