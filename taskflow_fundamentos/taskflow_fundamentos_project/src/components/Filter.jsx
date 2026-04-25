import { useState } from "react";

export default function Filter({ filter, setFilter }) {

    return (
        <>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value='Todos'>Todos</option>
            <option value='Pendentes'>Pendentes</option>
            <option value='Concluídas'>Concluídas</option>
        </select>
        </>
    );
}