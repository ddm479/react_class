import React from "react";
import Airbnb from "./Airbnb";
const airbnbs = [
    {
        image: "images/seoul.png", 
        // 리액트에서 img 사용할 때에는 public 폴더에 image폴더 만들고 경로는 "images/seoul.png"와 같이
        color: "#de3151",
        title: "서울",
        distance: "2",
    },
    {
        image: "images/incheon.png",
        color: "#cc2d4a",
        title: "인천",
        distance: "29",
    },
    {
        image: "images/daegu.png",
        color: "#d93b30",
        title: "대구",
        distance: "237",
    },
    {
        image: "images/daejeon.png",
        color: "#bc1a6e",
        title: "대전",
        distance: "140",
    },
];

function AirbnbList() {
    return (
        <div>
            {airbnbs.map((airbnb) => {
                return <Airbnb
                    image={airbnb.image} color={airbnb.color}
                    title={airbnb.title} distance={airbnb.distance}
                />;
            })}
        </div>
    );
}

export default AirbnbList;