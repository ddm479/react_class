import styled from "styled-components";
import './DisplayFlex.css';

const StyleButton = styled.button`
    color: white;
    background-color: orange;
    font-size: 15px;
`;

const BlueButton = styled.button`
    color:white;
    background-color:blue;
    font-size:15px;
`;

const MyButton = styled.button`
    color: white;
    background-color: yellow;
    font-size: 15px;
`;

const YellowButton = styled(MyButton)`
    color:black;
`;
// 오버라이딩 같은 거라고 이해, color가 black으로 적용됨, 스타일드 컴포넌트를 wrapping 하여 css를 추가로 설정함

function StyledButtons() {
    return (
        <div className='flexContainer5'>
            <StyleButton>스타일버튼</StyleButton >
            <BlueButton>블루버튼</BlueButton>
            <YellowButton>노랑버튼</YellowButton>
        </div>
    )
}
export default StyledButtons;