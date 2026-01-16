import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { AppState, ActionType } from '../types';
import { INITIAL_STATE } from '../constants';

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<ActionType>;
}>({
  state: INITIAL_STATE,
  dispatch: () => null,
});

const appReducer = (state: AppState, action: ActionType): AppState => {
  switch (action.type) {
    case 'UPDATE_CONFIG':
      return { ...state, config: { ...state.config, ...action.payload } };
    case 'ADD_APPOINTMENT':
      return { ...state, appointments: [...state.appointments, action.payload] };
    case 'UPDATE_APPOINTMENT_STATUS':
      return {
        ...state,
        appointments: state.appointments.map((appt) =>
          appt.id === action.payload.id ? { ...appt, status: action.payload.status } : appt
        ),
      };
    case 'ADD_SERVICE':
      return { ...state, services: [...state.services, action.payload] };
    case 'UPDATE_SERVICE':
      return {
          ...state,
          services: state.services.map(s => s.id === action.payload.id ? action.payload : s)
      };
    case 'REMOVE_SERVICE':
        return {
            ...state,
            services: state.services.filter(s => s.id !== action.payload)
        }
    case 'ADD_FAQ':
      return { ...state, faqs: [...state.faqs, action.payload] };
    case 'ADD_DOCTOR':
      return { ...state, doctors: [...state.doctors, action.payload] };
    default:
      return state;
  }
};

export const AppProvider = ({ children }: { children?: ReactNode }) => {
  // Try to load from local storage first for persistence
  const init = () => {
      try {
          const stored = localStorage.getItem('activa_db');
          return stored ? JSON.parse(stored) : INITIAL_STATE;
      } catch (e) {
          return INITIAL_STATE;
      }
  }

  const [state, dispatch] = useReducer(appReducer, INITIAL_STATE, init);

  // Persist state changes
  useEffect(() => {
    localStorage.setItem('activa_db', JSON.stringify(state));
  }, [state]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);