import { useState } from 'react';
import './App.css';

const questions = [
  {
    title: 'Capitales del mundo',
    statements: [
      { text: 'La capital de Australia es Sídney.', isFalse: true },
      { text: 'La capital de Canadá es Ottawa.', isFalse: false },
      { text: 'La capital de Brasil es Brasilia.', isFalse: false },
    ],
  },
  {
    title: 'Banderas',
    statements: [
      { text: 'La bandera de Suiza es cuadrada.', isFalse: false },
      { text: 'La bandera de Nepal no tiene forma rectangular.', isFalse: false },
      { text: 'La bandera de Japón tiene una luna roja sobre fondo blanco.', isFalse: true },
    ],
  },
  {
    title: 'Idiomas oficiales',
    statements: [
      { text: 'En Egipto se habla árabe como idioma oficial.', isFalse: false },
      { text: 'En Brasil, el idioma oficial es el portugués.', isFalse: false },
      { text: 'En Argentina, el idioma oficial es el italiano.', isFalse: true },
    ],
  },
  {
    title: 'Geografía',
    statements: [
      { text: 'Rusia es el país más grande del mundo.', isFalse: false },
      { text: 'África es el continente con más países.', isFalse: false },
      { text: 'El monte Everest se encuentra en Japón.', isFalse: true },
    ],
  },
  {
    title: 'Curiosidades',
    statements: [
      { text: 'Mónaco es más pequeño que el Central Park de Nueva York.', isFalse: false },
      { text: 'Groenlandia es un país independiente de Dinamarca.', isFalse: true },
      { text: 'El Vaticano es el país más pequeño del mundo.', isFalse: false },
    ],
  },
];

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);

  const currentQuestion = questions[currentIndex];

  const handleSelect = (index) => {
    if (selected !== null) return;
    setSelected(index);
    if (currentQuestion.statements[index].isFalse) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    setSelected(null);
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(currentIndex + 1);
    } else {
      alert(`Juego terminado. Puntuación: ${score}/${questions.length}`);
      setCurrentIndex(0);
      setScore(0);
    }
  };

  return (
    <div className="app-container">
      <h1>¿Cuál es la afirmación falsa?</h1>
      <div className="question-box">
        <h2>{currentQuestion.title}</h2>
        <ul className="options-list">
          {currentQuestion.statements.map((statement, index) => (
            <li
              key={index}
              onClick={() => handleSelect(index)}
              className={`option ${
                selected !== null
                  ? statement.isFalse
                    ? 'false-answer'
                    : index === selected
                    ? 'selected'
                    : ''
                  : ''
              }`}
            >
              {statement.text}
            </li>
          ))}
        </ul>
        {selected !== null && (
          <button className="next-button" onClick={nextQuestion}>
            Siguiente
          </button>
        )}
      </div>
      <div className="score">Puntuación: {score}</div>
    </div>
  );
}

export default App;
