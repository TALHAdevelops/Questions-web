import { useState, useEffect } from 'react'

// Q1: Remove duplicates from array
function Q1Preview() {
  const input = [1, 2, 2, 3, 4, 4, 5]
  const output = [...new Set(input)]
  return (
    <div>
      <div className="label">Input</div>
      <div className="input-val">[{input.join(', ')}]</div>
      <div className="arrow">↓</div>
      <div className="label">Output</div>
      <div className="output-val">[{output.join(', ')}]</div>
    </div>
  )
}

// Q2: Reverse a string
function Q2Preview() {
  const input = "JavaScript"
  const output = input.split('').reverse().join('')
  return (
    <div>
      <div className="label">Input</div>
      <div className="input-val">"{input}"</div>
      <div className="arrow">↓</div>
      <div className="label">Output</div>
      <div className="output-val">"{output}"</div>
    </div>
  )
}

// Q3: Even/Odd numbers
function Q3Preview() {
  const input = [1, 2, 3, 4, 5, 6, 7, 8]
  const even = input.filter(n => n % 2 === 0)
  const odd = input.filter(n => n % 2 !== 0)
  return (
    <div>
      <div className="label">Input</div>
      <div className="input-val">[{input.join(', ')}]</div>
      <div className="arrow">↓</div>
      <div className="label">Even</div>
      <div className="output-val">[{even.join(', ')}]</div>
      <div className="label">Odd</div>
      <div className="output-val">[{odd.join(', ')}]</div>
    </div>
  )
}

// Q4: Largest number
function Q4Preview() {
  const input = [12, 45, 7, 89, 23, 56]
  const output = Math.max(...input)
  return (
    <div>
      <div className="label">Input</div>
      <div className="input-val">[{input.join(', ')}]</div>
      <div className="arrow">↓</div>
      <div className="label">Largest</div>
      <div className="output-val">{output}</div>
    </div>
  )
}

// Q5: Count vowels
function Q5Preview() {
  const input = "JavaScript"
  const count = input.match(/[aeiou]/gi)?.length || 0
  return (
    <div>
      <div className="label">Input</div>
      <div className="input-val">"{input}"</div>
      <div className="arrow">↓</div>
      <div className="label">Vowel Count</div>
      <div className="output-val">{count}</div>
    </div>
  )
}

// Q6: Capitalize first letter
function Q6Preview() {
  const input = "hello world from javascript"
  const output = input.replace(/\b\w/g, c => c.toUpperCase())
  return (
    <div>
      <div className="label">Input</div>
      <div className="input-val">"{input}"</div>
      <div className="arrow">↓</div>
      <div className="label">Output</div>
      <div className="output-val">"{output}"</div>
    </div>
  )
}

// Q7: Remove falsy values
function Q7Preview() {
  const input = '[0, 1, false, 2, "", 3, null, undefined, NaN]'
  const output = [0, 1, false, 2, "", 3, null, undefined, NaN].filter(Boolean)
  return (
    <div>
      <div className="label">Input</div>
      <div className="input-val">{input}</div>
      <div className="arrow">↓</div>
      <div className="label">Output</div>
      <div className="output-val">[{output.join(', ')}]</div>
    </div>
  )
}

// Q8: Array sum
function Q8Preview() {
  const input = [10, 20, 30, 40, 50]
  const output = input.reduce((a, b) => a + b, 0)
  return (
    <div>
      <div className="label">Input</div>
      <div className="input-val">[{input.join(', ')}]</div>
      <div className="arrow">↓</div>
      <div className="label">Sum</div>
      <div className="output-val">{output}</div>
    </div>
  )
}

// Q9: Find missing numbers
function Q9Preview() {
  const input = [1, 2, 4, 6, 7, 9, 10]
  const full = Array.from({ length: 10 }, (_, i) => i + 1)
  const missing = full.filter(n => !input.includes(n))
  return (
    <div>
      <div className="label">Input (1-10)</div>
      <div className="input-val">[{input.join(', ')}]</div>
      <div className="arrow">↓</div>
      <div className="label">Missing</div>
      <div className="output-val">[{missing.join(', ')}]</div>
    </div>
  )
}

// Q10: Mini Todo App (advanced JS concepts)
function Q10Preview() {
  const [tasks, setTasks] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(true)

  // async/await simulation
  useEffect(() => {
    const fetchTasks = async () => {
      await new Promise(r => setTimeout(r, 500))
      setTasks([
        { id: 1, text: 'Learn destructuring', done: true },
        { id: 2, text: 'Practice spread operator', done: false },
      ])
      setLoading(false)
    }
    fetchTasks()
  }, [])

  const addTask = () => {
    if (!input.trim()) return
    // spread operator
    setTasks(prev => [...prev, { id: Date.now(), text: input, done: false }])
    setInput('')
  }

  // destructuring + map/filter
  const toggleTask = (id) => {
    setTasks(prev => prev.map(task =>
      task.id === id ? { ...task, done: !task.done } : task
    ))
  }

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(task => task.id !== id))
  }

  if (loading) return <div className="mini-app"><div className="loading-text">Loading tasks (async/await)...</div></div>

  return (
    <div className="mini-app">
      <div style={{ display: 'flex', gap: '0.4rem' }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Add task..."
          onKeyDown={e => e.key === 'Enter' && addTask()}
        />
        <button onClick={addTask}>+</button>
      </div>
      <div className="task-list">
        {tasks.map(({ id, text, done }) => (
          <div key={id} className={`task-item ${done ? 'done' : ''}`}>
            <span>{text}</span>
            <div className="task-actions">
              <button onClick={() => toggleTask(id)}>{done ? '↩' : '✓'}</button>
              <button className="del" onClick={() => deleteTask(id)}>✕</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

const questions = [
  {
    id: 1,
    title: 'Remove Duplicates from Array',
    preview: Q1Preview,
    code: `function removeDuplicates(arr) {
  return [...new Set(arr)];
}

// Example
const arr = [1, 2, 2, 3, 4, 4, 5];
console.log(removeDuplicates(arr)); // [1, 2, 3, 4, 5]`,
  },
  {
    id: 2,
    title: 'Reverse a String',
    preview: Q2Preview,
    code: `function reverseString(str) {
  return str.split('').reverse().join('');
}

// Example
console.log(reverseString("JavaScript")); // "tpircSavaJ"`,
  },
  {
    id: 3,
    title: 'Even/Odd Numbers from Array',
    preview: Q3Preview,
    code: `function separateEvenOdd(arr) {
  const even = arr.filter(n => n % 2 === 0);
  const odd = arr.filter(n => n % 2 !== 0);
  return { even, odd };
}

// Example
const { even, odd } = separateEvenOdd([1,2,3,4,5,6,7,8]);
console.log("Even:", even); // [2, 4, 6, 8]
console.log("Odd:", odd);   // [1, 3, 5, 7]`,
  },
  {
    id: 4,
    title: 'Find Largest Number in Array',
    preview: Q4Preview,
    code: `function findLargest(arr) {
  return Math.max(...arr);
}

// Example
console.log(findLargest([12, 45, 7, 89, 23, 56])); // 89`,
  },
  {
    id: 5,
    title: 'Count Vowels in a String',
    preview: Q5Preview,
    code: `function countVowels(str) {
  const matches = str.match(/[aeiou]/gi);
  return matches ? matches.length : 0;
}

// Example
console.log(countVowels("JavaScript")); // 3`,
  },
  {
    id: 6,
    title: 'Capitalize First Letter of Each Word',
    preview: Q6Preview,
    code: `function capitalizeWords(str) {
  return str.replace(/\\b\\w/g, char => char.toUpperCase());
}

// Example
console.log(capitalizeWords("hello world from javascript"));
// "Hello World From Javascript"`,
  },
  {
    id: 7,
    title: 'Remove Falsy Values from Array',
    preview: Q7Preview,
    code: `function removeFalsy(arr) {
  return arr.filter(Boolean);
}

// Example
const arr = [0, 1, false, 2, "", 3, null, undefined, NaN];
console.log(removeFalsy(arr)); // [1, 2, 3]`,
  },
  {
    id: 8,
    title: 'Sum of Array Elements',
    preview: Q8Preview,
    code: `function arraySum(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}

// Example
console.log(arraySum([10, 20, 30, 40, 50])); // 150`,
  },
  {
    id: 9,
    title: 'Find Missing Numbers in Range',
    preview: Q9Preview,
    code: `function findMissing(arr, max) {
  const full = Array.from({ length: max }, (_, i) => i + 1);
  return full.filter(n => !arr.includes(n));
}

// Example
console.log(findMissing([1,2,4,6,7,9,10], 10));
// [3, 5, 8]`,
  },
  {
    id: 10,
    title: 'Mini Todo App (Advanced JS Concepts)',
    preview: Q10Preview,
    code: `// Uses: destructuring, spread, map/filter, async/await
import { useState, useEffect } from 'react';

function TodoApp() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');

  // async/await to simulate fetching data
  useEffect(() => {
    const fetchTasks = async () => {
      await new Promise(r => setTimeout(r, 500));
      setTasks([
        { id: 1, text: 'Learn destructuring', done: true },
        { id: 2, text: 'Practice spread operator', done: false },
      ]);
    };
    fetchTasks();
  }, []);

  // Spread operator to add tasks
  const addTask = () => {
    if (!input.trim()) return;
    setTasks(prev => [...prev, { id: Date.now(), text: input, done: false }]);
    setInput('');
  };

  // Destructuring + map to toggle
  const toggleTask = (id) => {
    setTasks(prev => prev.map(task =>
      task.id === id ? { ...task, done: !task.done } : task
    ));
  };

  // Filter to delete
  const deleteTask = (id) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  return (
    <div>
      <input value={input} onChange={e => setInput(e.target.value)} />
      <button onClick={addTask}>Add</button>
      {tasks.map(({ id, text, done }) => (
        <div key={id}>
          <span style={{ textDecoration: done ? 'line-through' : 'none' }}>
            {text}
          </span>
          <button onClick={() => toggleTask(id)}>Toggle</button>
          <button onClick={() => deleteTask(id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}`,
  },
]

export default questions
