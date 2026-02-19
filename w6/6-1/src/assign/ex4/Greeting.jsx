import React from "react";
import UserGreeting from "./UserGreeting";
import GuestGreeting from "./GuestGreeting";
function Greeting(props) {
    const isLoggedIn = props.isLoggedIn;
    // 아래가 조건부 렌더링
    if (isLoggedIn) return <UserGreeting />;
    else return <GuestGreeting />;
}
export default Greeting;
