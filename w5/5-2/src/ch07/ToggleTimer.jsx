import { useState } from "react";
import Timer from "./Timer";
function ToggleTimer() {
    const [showTimer, setShowTimer] = useState(false);
    return (
        <div>
            <header>
                {showTimer && <Timer />}
                <button
                    onClick={() => setShowTimer(!showTimer)} >
                    토글 타이머
                </button>
            </header>
        </div>
        // 클릭이 되면 <Timer> 컴포넌트 생성 -> <Timer> 컴포넌트가 mount되므로 이펙트함수 호출 -> 
    );
}
export default ToggleTimer;