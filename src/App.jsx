import logo from './logo.svg';
import CardList from './components/CardList/CardList'
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
      </header>
      <main className='App-main'>
        <CardList />
      </main>
    </div>
  );
}

export default App;