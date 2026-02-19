import React, { useState } from "react";


function Input(props) {
    if(props.isLoggedIn){
        return null;
    }
    
    return (
        
       <input/> // 고민의 흔적
    )
}

export default Input;

/* function Input(props) {
    const [id, setID] = useState("");

    const handleChange = (event)=>{
        setID(event.target.value);
    }
    return (
        
        <input value={id} onChange={handleChange} />
    )
}

export default Input; */