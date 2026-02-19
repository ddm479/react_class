import logo from './logo.svg';
import './App.css';

function Header() {  
  return (  
    <header className="App">  
    <h1>  
      <h3>reactjs연습</h3>
    </h1>
    </header>
  );
}

function Navi(){
  return(
    <nav>
      <ul>
        <li>
          <a href="/">메뉴1</a>{""}
        </li>
        <li>
          <a href="/">메뉴2</a>
        </li>
      </ul>
    </nav>
  );
}

function Section(){
  return(
    <section>
      <p>오늘은 리액트 구조를배우는 날</p>
    </section>
  )
}
function App() {
  return (
    <div>
      <Header></Header>
      <hr></hr>
      <Navi></Navi>
      <hr></hr>
      <Section></Section>
    </div>
    
  );
}

export default App;
