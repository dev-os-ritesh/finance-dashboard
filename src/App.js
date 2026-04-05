import React, { useReducer, useEffect, useState } from "react";
import Dashboard from "./pages/Dashboard";
import { transactions as mockData } from "./data/mockData";
import "./styles/main.css";

const initialState = {
  transactions: [],
  loading: true,
  error: null
};

function transactionReducer(state, action) {
  switch (action.type) {
    case 'FETCH_INIT':
      return { ...state, loading: true, error: null };
    case 'FETCH_SUCCESS':
      return { ...state, loading: false, transactions: action.payload };
    case 'FETCH_FAILURE':
      return { ...state, loading: false, error: action.payload };
    case 'ADD_TX':
      return { ...state, transactions: [action.payload, ...state.transactions] };
    case 'UPDATE_TX':
      return { ...state, transactions: state.transactions.map(t => t.id === action.payload.id ? action.payload : t) };
    case 'DELETE_TX':
      return { ...state, transactions: state.transactions.filter(t => t.id !== action.payload) };
    default:
      return state;
  }
}

function App() {
  const [state, dispatch] = useReducer(transactionReducer, initialState);
  const [role, setRole] = useState("viewer");

  // Mock API Integration
  useEffect(() => {
    dispatch({ type: 'FETCH_INIT' });
    const loadData = () => {
      try {
        const saved = localStorage.getItem("finance-dashboard-tx");
        if (saved) {
          dispatch({ type: 'FETCH_SUCCESS', payload: JSON.parse(saved) });
        } else {
          dispatch({ type: 'FETCH_SUCCESS', payload: mockData });
        }
      } catch (e) {
        dispatch({ type: 'FETCH_FAILURE', payload: "Failed to load data" });
      }
    };
    
    // Simulate network delay
    setTimeout(loadData, 1200);
  }, []);

  useEffect(() => {
    if (!state.loading) {
        localStorage.setItem("finance-dashboard-tx", JSON.stringify(state.transactions));
    }
  }, [state.transactions, state.loading]);

  return (
    <Dashboard
      transactions={state.transactions}
      loading={state.loading}
      dispatch={dispatch}
      role={role}
      setRole={setRole}
    />
  );
}

export default App;