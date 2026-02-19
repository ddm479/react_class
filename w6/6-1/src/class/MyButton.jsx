import React from "react";

function MyButton(props) {
    const handleDelete = (id, event) => {
        console.log(id, event.target); // 1 <button value="value값 테스트해보기">삭제하기</button> 출력됨
        console.log(id, event.target.value); // 1 "value값 테스트해보기"  출력됨
    };

    return (
        <button value = "value값 테스트해보기" 
        onClick={(event) => handleDelete(1, event)}>삭제하기</button>
    );
}

export default MyButton;