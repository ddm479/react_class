import styled from "styled-components";
import './DisplayFlex.css'

// 공통 css 설정
const StyleSignal = styled.div`
    width: 100px;
    height: 100px;
    border-radius: 50%;
`;

// props로 넘겨진 조건에 맞게 추가 설정 또는 변경설정
const TrafficSignal = styled(StyleSignal)`
    background-color: ${(props) => {
        if (props.warning) { return 'yellow' }
        else if (props.wait) { return 'red' }
        else return 'green'
    }}
`;

function Signal() {
    return (
        <div className="flexContainer2">
            <TrafficSignal wait></TrafficSignal>
            <TrafficSignal></TrafficSignal>
            <TrafficSignal warning></TrafficSignal>
        </div>
    )
}
export default Signal;