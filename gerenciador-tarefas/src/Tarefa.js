import React, { useContext } from "react";
import { TaskContext } from "./TaskContext";

function Tarefa({ tarefa }) {
  const { dispatch } = useContext(TaskContext);

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
      <input
        type="checkbox"
        checked={tarefa.concluida}
        onChange={() => dispatch({ type: "TOGGLE_TAREFA", payload: tarefa.id })}
      />
      <span style={{ textDecoration: tarefa.concluida ? "line-through" : "none" }}>
        {tarefa.nome}
      </span>
    </div>
  );
}

export default Tarefa;
