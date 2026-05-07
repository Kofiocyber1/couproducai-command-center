'use client';
import { useState, useEffect } from 'react';
import StatCard from '@/components/StatCard';
import { Zap, Target, Flame, TrendingUp, X, Check } from 'lucide-react';

const PHASES = [
  { name: 'Foundation', range: '1–30', color: 'var(--brand-blue)' },
  { name: 'Growth', range: '31–60', color: 'var(--brand-green)' },
  { name: 'Scale', range: '61–90', color: 'var(--brand-orange)' },
];

const MOTIVATIONS = [
  "Every master was once a beginner. Day 1 is the hardest.",
  "You're building the foundation. Trust the process.",
  "Consistency beats intensity. Keep showing up.",
  "The first 30 days are about proving you can commit.",
  "You're past the danger zone. Most people quit by now.",
  "Halfway through. The habits are becoming automatic.",
  "Your discipline is your superpower. Almost there.",
  "The home stretch. You've already won — just finish.",
  "90 days of compound growth. Look how far you've come.",
  "Legendary consistency. You've built something real.",
];

interface Todo {
  id: number;
  text: string;
  done: boolean;
}

export default function ProductivityPage() {
  const [habits, setHabits] = useState<boolean[]>(Array(90).fill(false));
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState('');
  const [notes, setNotes] = useState('');

  // Load from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('mc-habits');
      if (saved) setHabits(JSON.parse(saved));
      const savedTodos = localStorage.getItem('mc-todos');
      if (savedTodos) setTodos(JSON.parse(savedTodos));
      const savedNotes = localStorage.getItem('mc-notes');
      if (savedNotes) setNotes(savedNotes);
    } catch {}
  }, []);

  // Save to localStorage
  useEffect(() => { localStorage.setItem('mc-habits', JSON.stringify(habits)); }, [habits]);
  useEffect(() => { localStorage.setItem('mc-todos', JSON.stringify(todos)); }, [todos]);
  useEffect(() => { localStorage.setItem('mc-notes', notes); }, [notes]);

  const daysCompleted = habits.filter(Boolean).length;
  const currentDay = habits.findIndex(h => !h) + 1 || 91;
  const streak = (() => {
    let s = 0;
    for (let i = habits.length - 1; i >= 0; i--) {
      if (habits[i]) s++;
      else break;
    }
    return s;
  })();
  const currentPhase = currentDay <= 30 ? 'Foundation' : currentDay <= 60 ? 'Growth' : 'Scale';
  const progress = Math.round((daysCompleted / 90) * 100);
  const motivationIdx = Math.min(Math.floor(progress / 10), MOTIVATIONS.length - 1);

  const toggleHabit = (i: number) => {
    const next = [...habits];
    next[i] = !next[i];
    setHabits(next);
  };

  const addTodo = () => {
    if (!newTodo.trim()) return;
    setTodos([...todos, { id: Date.now(), text: newTodo.trim(), done: false }]);
    setNewTodo('');
  };

  const toggleTodo = (id: number) => {
    setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  return (
    <>
      <div className="page-header">
        <h1>⚡ Productivity</h1>
        <p>Track habits, tasks, and personal growth</p>
      </div>

      <div className="stats-grid">
        <StatCard label="Days Completed" value={daysCompleted} badge={`of 90`} color="green" icon={<Target size={18}/>} stagger={1} />
        <StatCard label="Current Streak" value={streak} badge="days" color="orange" icon={<Flame size={18}/>} stagger={2} />
        <StatCard label="Current Phase" value={currentPhase} color="blue" icon={<Zap size={18}/>} stagger={3} />
        <StatCard label="Progress" value={`${progress}%`} color="purple" icon={<TrendingUp size={18}/>} stagger={4} />
      </div>

      <div className="motivation-banner">
        &ldquo;{MOTIVATIONS[motivationIdx]}&rdquo;
      </div>

      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <div className="card-title"><Target size={14} /> 90-Day Habit Tracker</div>
        <div className="phase-labels">
          {PHASES.map(p => (
            <div key={p.name} className="phase-label" style={{ color: p.color }}>
              {p.name} ({p.range})
            </div>
          ))}
        </div>
        <div className="habit-grid">
          {habits.map((done, i) => {
            const isToday = i === currentDay - 1;
            return (
              <div
                key={i}
                className={`habit-cell ${done ? 'done' : ''} ${isToday && !done ? 'today' : ''}`}
                onClick={() => toggleHabit(i)}
                title={`Day ${i + 1}`}
              />
            );
          })}
        </div>
      </div>

      <div className="two-col">
        <div className="card">
          <div className="card-title"><Check size={14} /> Quick Todos</div>
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem' }}>
            <input
              className="todo-input"
              placeholder="Add a task..."
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addTodo()}
            />
            <button className="save-btn" onClick={addTodo} style={{ margin: 0, whiteSpace: 'nowrap' }}>Add</button>
          </div>
          {todos.map((todo) => (
            <div key={todo.id} className="todo-item">
              <div className={`todo-checkbox ${todo.done ? 'checked' : ''}`} onClick={() => toggleTodo(todo.id)}>
                {todo.done && <Check size={12} color="#fff" />}
              </div>
              <span className={`todo-text ${todo.done ? 'completed' : ''}`}>{todo.text}</span>
              <button onClick={() => deleteTodo(todo.id)} style={{ color: 'var(--text-muted)', padding: '0.25rem' }}>
                <X size={14} />
              </button>
            </div>
          ))}
          {todos.length === 0 && (
            <div style={{ textAlign: 'center', padding: '1.5rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              No tasks yet. Add one above!
            </div>
          )}
        </div>

        <div className="card">
          <div className="card-title"><Zap size={14} /> Notes</div>
          <textarea
            className="notes-textarea"
            placeholder="Jot down thoughts, ideas, reflections..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>
      </div>
    </>
  );
}
