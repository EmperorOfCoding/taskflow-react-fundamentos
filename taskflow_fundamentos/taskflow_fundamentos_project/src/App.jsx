import { useEffect, useState } from 'react';

import AddTask from './components/AddTask';
import TasksList from './components/TasksList';
import Filter from './components/Filter';

import './css/App.css';

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : [];
  });
  const [filter, setFilter] = useState('Todos');
  const [totalTasksCount, setTotalTasksCount] = useState(0);
  const [totalCompletedTasks, setTotalCompletedTasks] = useState(0);
  const [totalPendingTasks, setTotalPendingTasks] = useState(0);
  // Contagem das tasks (pendentes, concluídas, totais)
  useEffect(() => {
    setTotalTasksCount(tasks.length);
    setTotalCompletedTasks(tasks.filter(task => task.completed).length);
    setTotalPendingTasks(tasks.filter(task => !task.completed).length);
  })
  // Salvar tasks no Local Storage
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (newTask) => {
    setTasks([...tasks, { id: Date.now(), text: newTask, completed: false, state: 'Pendente' }]);
  }

  const toggleTask = (taskId) => {
    setTasks(prev => prev.map(task => task.id === taskId ?
      { ...task, completed: !task.completed, state: !task.completed ? 'Completed' : 'Pendente' }
      :
      task));
  }

  const removeTask = (id) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  }

  const editTask = (id, newText) => {
    setTasks(prev => prev.map(task => task.id === id ? { ...task, text: newText } : task));
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === 'Todos') return true;
    if (filter === 'Pendentes') return task.state === 'Pendente';
    if (filter === 'Concluídas') return task.state === 'Completed'
  });

  return <div className='container'>
    <h1>TaskFlow - React Fundamentos</h1>
    <Filter
      filter={filter}
      setFilter={setFilter} />
    <AddTask onAddTask={addTask} />
    <TasksList
      tasks={filteredTasks}
      toggleTask={toggleTask}
      removeTask={removeTask}
      editTask={editTask}
      filter={filter}
      setFilter={setFilter}
      totalTasksCount={totalTasksCount}
      totalCompletedTasks={totalCompletedTasks}
      totalPendingTasks={totalPendingTasks}
    />

  </div>

}

export default App
