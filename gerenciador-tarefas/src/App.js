import React, { useContext, useState } from "react";
import ListaDeTarefas from "./ListaDeTarefas";
import { TaskProvider, TaskContext } from "./TaskContext";

function AppConteudo() {
  const { dispatch, state } = useContext(TaskContext);
  const [texto, setTexto] = useState("");

  function adicionar() {
    if (texto.trim() === "") return;
    dispatch({ type: "ADD_TAREFA", payload: texto.trim() });
    setTexto("");
  }

  return (
    <div style={{ width: "480px", margin: "30px auto", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ textAlign: "center" }}>Gerenciador de Tarefas</h1>

      <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
        <input
          style={{ flex: 1, padding: "8px" }}
          type="text"
          placeholder="Digite uma tarefa"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") adicionar(); }}
        />
        <button onClick={adicionar} style={{ padding: "8px 12px" }}>
          Adicionar
        </button>
      </div>

      <div style={{ display: "flex", gap: "8px", marginBottom: "8px" }}>
        <button
          onClick={() => dispatch({ type: "SET_FILTRO", payload: "todas" })}
          style={{ padding: "6px 10px", background: state.filtro === "todas" ? "#ddd" : "#f5f5f5" }}
        >
          Todas
        </button>
        <button
          onClick={() => dispatch({ type: "SET_FILTRO", payload: "concluidas" })}
          style={{ padding: "6px 10px", background: state.filtro === "concluidas" ? "#ddd" : "#f5f5f5" }}
        >
          Concluídas
        </button>
        <button
          onClick={() => dispatch({ type: "SET_FILTRO", payload: "pendentes" })}
          style={{ padding: "6px 10px", background: state.filtro === "pendentes" ? "#ddd" : "#f5f5f5" }}
        >
          Pendentes
        </button>
      </div>

      <ListaDeTarefas />
    </div>
  );
}

function App() {
  return (
    <TaskProvider>
      <AppConteudo />
    </TaskProvider>
  );
}

export default App;
