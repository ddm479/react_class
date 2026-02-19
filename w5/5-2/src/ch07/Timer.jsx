import { useEffect } from "react";
const Timer = () => {
    useEffect(() => {
        const timerID = setInterval(() => {
            console.log("타이머 진행중....");
        }, 1000);
        console.log("??마운트???")
        // clean-up (콤퍼넌트 제거직전 사전처리필요)
        return () => { 
            // 컴포넌트가 마운트 해제되기 전에 실햄됨
            clearInterval(timerID); 
        };
         // 멈추기 효과
    }, []); // 유형 B
// 재렌더링이 일어날 때 mount가 일어난다?
    return (
        <div> <span>타이머 시작.</span> </div>
    );
};
export default Timer;