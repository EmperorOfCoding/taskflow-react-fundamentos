import { useState } from "react";
import '../css/App.css';

export default function AddTask({ onAddTask }) {
    const [task, setTask] = useState('');

    const handleAddTask = () => {
        // Validar se o input digitado não está vazio
        if (task.trim() === '') {
            alert("Tarefa não pode ser vazia!");
            return;
        }
        // Envia a task adicionada para o App.jsx
        onAddTask(task);
        setTask('');
    }

    return (
        <div className="addTaskForm">
            <input
                type="text"
                placeholder="Digite uma nova tarefa..."
                value={task}
                onChange={(e) => setTask(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddTask()}></input>
            <button onClick={handleAddTask}>Criar nova Tarefa</button>
        </div>
    );

}