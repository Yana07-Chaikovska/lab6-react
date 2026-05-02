import { useState } from 'react';
import './App.css';

function HelloWorld() {
  const name = "React";

  return (
    <div>
      <h1>Hello, World!</h1>
      <p>Привіт з {name} 🚀</p>
    </div>
  );
}

function Recipe() {
  return (
    <div>
      <h1>Рецепт картопляного пюре 🥔</h1>

      <h2>Інгредієнти:</h2>
      <ul>
        <li>Картопля — 1 кг</li>
        <li>Молоко — 150 мл</li>
        <li>Масло — 50 г</li>
      </ul>

      <h2>Приготування:</h2>
      <ol>
        <li>Очистити картоплю</li>
        <li>Відварити</li>
        <li>Додати молоко і масло</li>
        <li>Розім’яти</li>
      </ol>
    </div>
  );
}

function Greeting() {
  return <h1>Привіт, мій друже!</h1>;
}

function App() {
  const [page, setPage] = useState('hello');

  return (
    <div style={{ textAlign: 'center' }}>
      <h2>Лабораторна №6</h2>

      <button onClick={() => setPage('hello')}>Hello</button>
      <button onClick={() => setPage('recipe')}>Рецепт</button>
      <button onClick={() => setPage('greeting')}>Привіт</button>

      {page === 'hello' && <HelloWorld />}
      {page === 'recipe' && <Recipe />}
      {page === 'greeting' && <Greeting />}
    </div>
  );
}

export default App;