import questions from './data/questions'
import QuestionCard from './components/QuestionCard'
import './App.css'

export default function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>10 JavaScript Interview Questions</h1>
        <p>Interactive examples with code solutions</p>
      </header>
      <div className="grid">
        {questions.map((q, i) => (
          <QuestionCard key={q.id} question={q} index={i} />
        ))}
      </div>
      <footer className="footer">MADE BY TALHA WITH 🧠</footer>
    </div>
  )
}
