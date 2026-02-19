import React from "react";
import styled from "styled-components";

import "./Airbnb.css";

const Bottom = styled.div`
    flex-grow: 1; 
    color: white;
    padding-left: 1rem; 
    font-weight: bold;
    background-color:${(props)=>props.b_color};
`;
// background-color:${props.b_color};

function Airbnb(props) {
    return (
        <div className="total">
            <div className="div_image">
                <img src={props.image} alt="오류나서 대체 텍스트 채워넣기" className="img" />
            </div>
            <Bottom b_color={props.color}>
                <h1>{props.title}</h1>
                <h3>{props.distance}km거리</h3>
            </Bottom>
        </div>
    ); //style={`background-color:${props.color}`}
}

export default Airbnb;