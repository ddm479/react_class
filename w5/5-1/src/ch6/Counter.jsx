import React, { useState } from "react";
const Counter = () => {
    const [count, setState] = useState(0);
    const onIncrease = () => {
        setState((count) => count + 1);
    };
    return (
        <div>
            <h2> 카운터 값: {count} </h2>
            <hr />
            <button onClick={onIncrease}> ♥ </button> 
        </div> // onClick으로 설정해야함
    );
};
export default Counter;
