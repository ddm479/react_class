import React, { useState } from "react";
const GoodBad = () => {
    const [good, setGood] = useState(0);
    const [bad, setBad] = useState(0);
    const onIncrease = () => { setGood((good) => good + 1); };
    const onDecrease = () => { setBad((bad) => bad + 1); };
    return (
        <div>
            <h2>
                <button onClick={onIncrease}>
                    <img src="good.png" width="30px" height="30px" alt="good" />
                </button> {" "}
                {good} {" "}
                <button onClick={onDecrease}>
                    <img src="bad.jpg" width="30px" height="30px" alt="bad" />
                </button> {" "}
                {bad}
            </h2>
        </div>
    ); // 이미지 파일은 pubic폴더에 저장해야함 지금은 다운안받음
};

export default GoodBad;