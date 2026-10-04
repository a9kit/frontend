import logo from './logo.webp';
import './App.css';
import { clickAction } from './util';

function App() {


  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" height="100px" width="700px"/>
      </header>
      <button onClick={clickAction} className="click_button">{"Hit API"}</button>
    </div>
  );
}

export default App;
