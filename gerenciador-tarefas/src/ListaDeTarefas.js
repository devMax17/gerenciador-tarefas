import React, { useContext } from "react";
import { TaskContext } from "./TaskContext";
import Tarefa from "./Tarefa";

function ListaDeTarefas() {
  const { state } = useContext(TaskContext);

  function filtrarTarefas() {
    if (state.filtro === "pendentes") {
      return state.tarefas.filter(t => !t.concluida);
    }
    if (state.filtro === "concluidas") {
      return state.tarefas.filter(t => t.concluida);
    }
    return state.tarefas;
  }

  const lista = filtrarTarefas();

  if (lista.length === 0) {
    return <p>Nenhuma tarefa no filtro atual.</p>;
  }

  return (
    <div style={{ marginTop: "15px" }}>
      {lista.map(tarefa => (
        <Tarefa key={tarefa.id} tarefa={tarefa} />
      ))}
    </div>
  );
}

export default ListaDeTarefas;
