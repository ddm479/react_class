import React, {useState} from "react";
function Toggle(props) {
    const [isToggleOn, setIsToggle] = useState(true);

    function handleClick(){ 
        setIsToggle((isToggleOn)=>!isToggleOn);
        console.log("토글 상태:", isToggleOn);
    }
    // 이벤트 발생(여기서는 클릭) 시 호출
    return <button onClick={handleClick}>  
                {isToggleOn ? "클릭A": "클릭B"}
            </button>;
}

export default Toggle;