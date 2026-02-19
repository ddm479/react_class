import React from 'react' 
// 컨텍스트 객체 생성
const ThemeContext = React.createContext('light'); // 초깃값 'light'
{/* 컨텍스트이름.Provider로 감싸지지 않은 컴포넌트에서는 컨텍스트 값 사용불가 */}
// Provider의 value는 value라고 써야함

function ContextApp() {
    return (
        
        <ThemeContext.Provider value='lavender'>
            <Toolbar />
        </ThemeContext.Provider>
    )
}
function Toolbar() {
    return (
        <div>
            <ThemeButton />
        </div>
    )
}
function ThemeButton() {
    return (
        <div>
            <Button />
        </div>
    )
}
function Button() {
    return (
        <div>
            {/* 사용하고자 하는 곳(return 밖이든 안이든 상관 없는 듯)에서 컨텍스트이름.Consumer로 감싸야한다. 구독방식의 구독처리부분
            컨텍스트에서 값을 가져올 때 변수이름은 상관 없는 듯
            */}
            <ThemeContext.Consumer>
                {(valueNameNoSangGwan) => (<div
                    style={{
                        margin: 50,
                        padding: 50,
                        backgroundColor: valueNameNoSangGwan, /* 이곳서 사용*/
                    }} >
                    <p> 컨텍스트를 가지고 데이터를 전달하는 예 </p>
                    <button>확인</button>
                </div>)
                }
            </ThemeContext.Consumer>
        </div >
    )
}
export default ContextApp;
