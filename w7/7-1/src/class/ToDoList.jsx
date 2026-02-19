import React, { useState } from "react";
import './ToDoList.css';
function ToDoList() {
    const [inputItem, setInputItem] = useState('');
    const [itemList, setItemList] = useState([
        { id: '1', value: '리액트듣기' },
        { id: '2', value: '점심먹기' },
        { id: '3', value: '과제하기' }])

    const AddToDoList = () => {
        setItemList((prevItem) => {
            console.log(itemList.length + 1, inputItem);
            return [
                {
                    id: itemList.length + 1,
                    value: inputItem,
                }, // itemList라는 객체 배열에 객체 추가 작업 
                ...prevItem, // 기존에 있던 배열의 값들을 여기서 푼다
            ]
        });
        setInputItem('');
    }

    // 선택한 아이템의 키값을 id 파라메터로 받아, filter함수로 리스트를 재생성한다. 
    // 재생성한 itemList 는 state변수이므로 렌더링이 되며, 화면이 자동으로 갱신된다. 
    const DeleteToDoList = (id) => {
        setItemList((itemList) => itemList.filter((itemList) => itemList.id !== id)); // 키가 중요하게 사용되는 순간!!, 들어온 id와 같지 않은 item들을 모아서 배열로 반환
        console.log(itemList);
    }
    
    return (
        <div className="container">
            <h1> To-Do List </h1>
            <div className="add-elements">
                <input id="add" value={inputItem} onChange={(event) => setInputItem(event.target.value)} />
                <button id="btn" onClick={AddToDoList}> 할일추가 </button>
            </div>
            <div id="element-list">
                <ul id="list">
                    {itemList.map((item) => {
                        return <li key={item.id}> {item.value}
                            <img src="trash.png" onClick={() => DeleteToDoList(item.id)} alt="trash"></img> 
                            </li>;
                    })}
                </ul>
            </div>

        </div>
    ); // img 태그사용해서 img 넣으면 태그사이에 공백없이 사용 ex -> <img></img>
}
export default ToDoList;

