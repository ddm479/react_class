import React, {useState, useEffect} from "react";
function ToggleA(props) {
    const [isToggleOn, setIsToggle] = useState(true);
    // state 변수가 바뀔때마다 렌더링 발생

    function handleClick(){ 
        setIsToggle((isToggleOn)=>!isToggleOn);
        console.log("토글 상태:", isToggleOn);
    }
    
    // 재 렌더링 시 이펙트함수 호출
    useEffect( ()=>{console.log("useEffect 사용 토글 상태:", isToggleOn);});
    
    // 이벤트 발생(여기서는 클릭) 시 호출
    return <button onClick={handleClick}>  
                {isToggleOn ? "클릭A": "클릭B"}
            </button>;
}

export default ToggleA;