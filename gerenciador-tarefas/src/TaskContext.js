import { createContext, useReducer } from "react";

export const TaskContext = createContext();

const initialState = {
  tarefas: [],
  filtro: "todas"
};

function reducer(state, action) {
  switch (action.type) {
    case "ADD_TAREFA":
      return {
        ...state,
        tarefas: [...state.tarefas, { id: Date.now(), nome: action.payload, concluida: false }]
      };

    case "TOGGLE_TAREFA":
      return {
        ...state,
        tarefas: state.tarefas.map(t =>
          t.id === action.payload ? { ...t, concluida: !t.concluida } : t
        )
      };

    case "SET_FILTRO":
      return {
        ...state,
        filtro: action.payload
      };

    default:
      return state;
  }
}

export function TaskProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <TaskContext.Provider value={{ state, dispatch }}>
      {children}
    </TaskContext.Provider>
  );
}
