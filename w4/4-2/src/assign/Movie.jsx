import React from "react";
import styled from "styled-components";
import "./Movie.css";

const Content = styled.div`
    width: 65%; 
    color: black;
    padding: 1rem 4rem;
    background-color:${(props) => props.b_color};
`;
// 위 아래 패딩 1rem, 왼쪽 오른쪽 패딩 2rem 

function Movie(props) {
    return (
        <div className="total"> 
            <div className="website_name">
                <h1>무비스토리</h1>
            </div>
            <div className="content_container"> 
                <div className="div_image">
                    <img src={props.image} alt="오류나서 대체 텍스트 채워넣기" className="img" />
                </div>
                <Content b_color={props.color}>
                    <h1 className="title">{props.title}</h1>
                    <h3 className="year">{props.year}</h3>
                    
                    <h3>{props.type}</h3>
                    <h3>{props.description}</h3>
                </Content>
            </div>
            <div className="bottom">

            </div>
        </div>
    );
}

export default Movie;