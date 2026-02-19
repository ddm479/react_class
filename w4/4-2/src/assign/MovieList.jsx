import React from "react";
import Movie from "./Movie";
const movies = [
    {
        image: "images/nolimit.png",
        color: "#1E82CD",
        title: "노리미트",
        year: "2022",
        type: "드라마",
        description: "놀라운 재능을 지닌 젊은 여성. 세계적인 기록을 보유한 노 리미트 프리 다이빙 강사와 깊고 파괴적인 사랑에 빠진다. 매혹적인 영상미의 로맨틱 드라마 영화."
    },
    {
        image: "images/strange.png",
        color: "#828282",
        title: "기묘한이야기",
        year: "2016",
        type: "미스터리",
        description: "인디애나주의 작은 마을에서 행방불명된 소년. 이와 함께 미스터리한 힘을 가진 소녀가 나타나고, 마을에는 기묘한 현상들이 일어나기 시작한다. 아들을 찾으려는 엄마와 마을 사람들은 이제 정부의 일급비밀 실험의 실체아 무시무시한 기묘한 현상들에 맞서야 한다."
    },
    {
        image: "images/myname.png",
        color: "#D2691E",
        title: "마이네임",
        year: "2021",
        type: "범죄 미스테리",
        description: "아빠를 잃었다. 그것도 바로 눈앞에서. 남은 딸은 결심한다. 반드시 내 손으로 복수 하겠노라고. 목표를 위해서라면 방법은 상관없다. 마약 조직의 언더커버가 되어 경찰에 잠입하는 것이라 해도."
    },
];

function MovieList() {
    return (
        <div>
            {movies.map((movie) => {
                return <Movie 
                    image={movie.image} color={movie.color}
                    title={movie.title} year={movie.year}
                    type={movie.type} description={movie.description}/>
                    ;
            })}
        </div>
    );
}

export default MovieList;