import React from "react";
import "./LoginComponent.css";
function Input(props) {
    return (
        <input
            className="form-group__input"
            type={props.type}           // input 태그의 type
            id={props.id}               
            placeholder={props.label}   // 칸에 나올 내용
            disabled={props.disabled}   // 보이게 할지 여부
        />
    );
}
export default Input;