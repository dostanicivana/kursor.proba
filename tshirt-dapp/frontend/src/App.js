import React from 'react';
import TShirtStore from './components/TShirtStore';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>🎽 T-Shirt Store</h1>
        <p>Premium T-Shirts on the Blockchain</p>
      </header>
      <main>
        <TShirtStore />
      </main>
    </div>
  );
}

export default App;