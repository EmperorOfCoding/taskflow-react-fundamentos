import { useState } from 'react';
import '../css/TasksList.css';

export default function TasksList({ tasks, toggleTask, removeTask, editTask, updateTaskStatus, totalTasksCount, totalCompletedTasks, totalPendingTasks }) {
    const [editingId, setEditingId] = useState(null); // Qual task está sendo editada
    const [editText, setEditText] = useState(''); // Valor do input (novo texto)

    var IsTasksEmpty = tasks.length === 0;

    return (
        <>
            <h2>Lista de Tarefas</h2>
            {IsTasksEmpty ? <p className='emptyMessage'>Lista vazia</p> :
                <ul className='tasksList'>
                    {tasks.map(task => (
                        <li key={task.id}>
                            <div className='taskItem'>
                                <input
                                    type='checkbox'
                                    checked={task.completed}
                                    onChange={() => toggleTask(task.id)} />

                                {editingId === task.id ? (
                                    <input
                                        className='taskTitle'
                                        value={editText}
                                        onChange={(e) => setEditText(e.target.value)} />
                                ) : (
                                    <span className={`taskTitle ${task.completed ? 'done' : ''}`}>
                                        {task.text}
                                    </span>
                                )}
                            </div>
                            <div className='taskActions'>
                                {editingId === task.id ? (
                                    <>
                                        {editText != '' ? <button className='editButton' onClick={() => {
                                            editTask(task.id, editText)
                                            setEditingId(null);
                                        }}>Salvar</button> : ''}
                                        <button className='removeButton' onClick={() => {
                                            setEditingId(null);
                                        }}>Cancelar</button>
                                    </>
                                ) : (
                                    <>
                                        <button className='editButton' onClick={() => {
                                            setEditingId(task.id);
                                            setEditText(task.text);
                                        }}>Editar</button>
                                        <button className='removeButton' onClick={() => 
                                            removeTask(task.id)}>Remover</button>
                                    </>
                                )}
                            </div>
                        </li>
                        
                    ))}
                </ul>}
                <span>Total de tarefas: {totalTasksCount}</span>
                <span>Total de tarefas concluídas: {totalCompletedTasks}</span>
                <span>Total de tarefas pendentes: {totalPendingTasks}</span>
        </>
    );

}