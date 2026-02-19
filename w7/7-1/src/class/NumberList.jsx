import React from "react";
function NumberList(props) {
    const { numbers } = props;
    const listItems = numbers.map((number) => <li key={number.toString()} > {number}</li>);
    const listItems2 = numbers.map((number, index) => <li key={index}> {number}</li>);
    // key 값 넣지 않으면 콘솔 창에 오류뜸 , key={index}
    return (
        <div>
            <ul> {listItems} </ul>
            <Seperator />
            <ul> {listItems2}</ul>
        </div>
    );
}
function Seperator() {
    return <hr></hr>;
}
export default NumberList;
