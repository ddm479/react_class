import React from "react";
import { useState } from "react";
import {sales} from './SaleItems';
import "./TimeSale.css";
function getDeadline(endDate) {
    let dead = new Date(endDate); // 마감 시간을 설정
    let current = new Date();
    let deadline = dead.getTime() - current.getTime();
    let hour = Math.floor(deadline / (1000 * 60 * 60)); // 시간계산
    let min = Math.floor((deadline % (1000 * 60 * 60)) / (1000 * 60)); //분계산
    let sec = Math.floor(((deadline % (1000 * 60 * 60)) % (1000 * 60)) / 1000); // 초계산
    return hour.toString(10) + ":" + min.toString(10) + ":" + sec.toString(10); // 10진수 문자열로 표기
}

function Card(props) {
    // onclick = () => props.text="구매성공!!!";
    const [buy, setBuy] = useState(false);
    return (
        <div className="card">
            <img src={props.img} className="cardimg" alt="product" />
            <div className="cardbody">
                <h2 className="cardtime">{getDeadline(props.time)}마감예정!</h2>
                <h2 className="cardtitle">{props.title}</h2>
                <p className="carddescription">{props.description}</p>
                <h3 className="cardprice">
                    <del style={{ color: "gray" }}>{props.oldprice}</del> {props.price}
                </h3>
                {(!buy) && <button onClick={()=>{setBuy(!buy);}}>{props.text}</button>}
                {buy && "구매성공"}
            </div>
        </div>
    );
}


function TimeSale(props) {
    return (
        <div className="wrapper">
            {sales.map((sale)=>{
                return (
                    <Card 
                        img={sale.img}
                        time={sale.time}
                        title={sale.title}
                        description={sale.description}
                        oldprice={sale.description}
                        price={sale.price}
                        text={sale.text}
                    />
                );
            })}
        </div>
    )
}
 {/*  <Card
                img="myfile.png"
                time={getDeadline("2022-9-23 06:20:00")}
                title="시간한정 특가세일 1탄"
                description="갤탭S8 Ultra 14.6 WiFi 128GB 최첨단 파워풀한 S펜, 멀티윈도우, 고성능!"
                oldprice="1,280,000원"
                price="589,000원"
                text="긴급구매"
                onClick={onclick}
            />   */}
export default TimeSale;