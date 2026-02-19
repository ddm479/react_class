import React, { useState } from "react";

function WarningBanner(props) {
    if (!props.warning) { return null; } // showWarning false
    /*
        함수형 컴포넌트에서 null을 return 하면 렌더링을 막을 수 있다.(브라우저에서 안보임)
        하지만 클래스 컴포넌트에서는 null을 리턴해도 렌더링됨
    */
    return <div> 경고! </div>; // showWarning true
}

function NoRendering(props) {
    const [showWarning, setShowWarning] = useState(false);
    const handleToggleClick = () => {
        setShowWarning((prevShowWarning) => !prevShowWarning);
    };
    return (
        <div>
            <WarningBanner warning={showWarning} /> 
            <button onClick={handleToggleClick}> {showWarning ? "감추기" : "보이기"}
            </button>
        </div>
    ); // 인라인처리
}
export default NoRendering;