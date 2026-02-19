import React, { useState, useEffect } from "react";
import './App.css';
const serverURL = "http://localhost:65010/users"; // 웹서버 접속주소
function App() {
  const [userData, setUserData] = useState(null); // 서버에서 받아올 사용자정보(객체배열)를 저장하는 곳
  const [isExit, setIsExit] = useState("");
  const getUserData = () => {
    fetch(serverURL) // fetch함수를 이용해 REST API로 회원목록을 요청
      .then((res) => res.json()) // 회원목록을 json포맷으로 수신, JSON 형태의 데이터를 자바스크립트 객체로 변환해서 얻을 수 있음
      .then((data) => {
        setUserData(data);
        console.log(data);
      }) // 받은 데이터를 setState 함수로 업데이트 함.
  }

  useEffect(getUserData, []); // mount시에만 서버데이터를 가져오도록 이펙트처리
  const onSubmitHandler = (event) => {
    event.preventDefault();
    const name = event.target.name.value;
    const id = event.target.id.value;
    const passwd = event.target.passwd.value;
    console.log("Submit버튼 클릭후 서버로 POST전송");
    fetch(serverURL, { // fetch함수로 데이터를 서버로 전송!
      method: 'POST', // POST method
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, id, passwd }), // javascript 객체를 JSON문자열로 변환함, 객체에서 속성과 값의 이름이 같을 때 생략가능
    })
      .then(getUserData()) // 등록한 데이터를 다시 가져옴
  }
  // 회원 확인부분 데이터 받아와서 state변수에 저장하고 나타내기 필요
  const onSubmitCheck = (event) => {
    event.preventDefault();
    const id = event.target.id.value;
    const passwd = event.target.passwd.value;
    console.log("Submit버튼 클릭후 서버로 POST전송");
    fetch(serverURL+"/check", { // fetch함수로 데이터를 서버로 전송!
      method: 'POST', // POST method
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ id, passwd}),
    }) 
      .then((response)=>{
        
        console.log(response);
        response.json();
        //console.log(response.json())
      }) // 응답(response)객체로부터 JSON 포멧의 응답 전문을 자바스크립트 객체로 변환하여 얻을 수 있다.
      .then((data)=>{
        console.log(data);
        setIsExit(data.isExit);
      })
      // .then(getUserData()) // 등록한 데이터를 다시 가져옴
  }
  return (
    < >
      <div>
        <h2> 회원등록 </h2>
        <form onSubmit={onSubmitHandler}>
          <input type="text" name="name" placeholder="이름" />
          <input type="text" name="id" placeholder="아이디" />
          <input type="text" name="passwd" placeholder="암호" />
          <button type="submit"> 등록 </button>
        </form>
      </div>
      <p> </p>
      <div>
        <h2> 회원확인 </h2>
        <form onSubmit={onSubmitCheck}>
          <input type="text" name="id" placeholder="아이디" />
          <input type="text" name="passwd" placeholder="암호" />
          <button type="submit"> 회원확인 </button>
        </form>
        <h2>{isExit}</h2>
      </div>
      <p> </p>
      <div>
        <h2> 회원명단 </h2>
        <ol>
          {(userData === null) ? ( // 데이터가 수신되었는지를 확인
            <p> 서버에서 데이터를 가져오는 중.... </p>
          ) : (
            userData.map((user, i) => ( // 수신되었다면 목록으로 처리
              <li key={user.keyid} > {user.name} {user.id} {user.passwd} </li>
            ))
          )}
        </ol>
      </div>
    </>
  )
}
export default App;

