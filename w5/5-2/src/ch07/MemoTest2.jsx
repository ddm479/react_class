import React, { useState, useCallback, useMemo } from "react";
function MemoTest2() {
    const [ex, setEx] = useState(0);
    const [why, setWhy] = useState(0);
    // useMemo 사용하기, ex값 변경되면 렌더링될 때 callback함수 호출됨
    useMemo(() => { console.log(ex); }, [ex]);
    
    console.log( useCallback( ( ) => { console.log(why); } , [why]) );
    // why의 값이 변경되지 않으면(변경되면 아닌가?) 함수를 실행하는 것이 아니라, ( ) => {console.log(why)} 라는 함수자체를 반환한다. 
    return (
        <div>
            <button onClick={() => setEx((curr) => curr + 1)}> X </button> {ex}
            <button onClick={() => setWhy((curr2) => curr2 + 1)}> Y </button> {why}
        </div>);
}
export default MemoTest2;