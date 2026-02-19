import React from "react";
function MemoList() {
    const todoList = ["write article", "read article", "Review article"];
    const totalTask = todoList.length;
    return (
        <div>
            <h1 style={{ color: "green" }}> GeeksForGeeks </h1>
            <b>
                {totalTask > 0 ? (<h2>The user has total {totalTask} task pending</h2>)
                    : <h2>The user has not any task pending</h2>}
            </b>
            <b>
                태그 안에서 조건부렌더링이나 변수를 사용하려면 중괄호를 쓰자
            </b>
        </div>
    );
    /*
        인라인 조건처리, if-else
        totalTask가 0보다 크면 (<h2>The user has total {totalTask} task pending</h2>) 렌더링
        작으면 (<h2>The user has not any task pending</h2>) 렌더링
    */

}
export default MemoList;