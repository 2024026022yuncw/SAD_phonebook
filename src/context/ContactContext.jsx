import { createContext, useContext, useReducer, useEffect } from 'react';

const ContactContext = createContext(null);

const STORAGE_KEY = 'phonebook_contacts';

function contactReducer(state, action) {
  switch (action.type) {
    case 'ADD':
      return [...state, action.payload];
    case 'UPDATE':
      return state.map((c) => (c.id === action.payload.id ? action.payload : c));
    case 'DELETE':
      return state.filter((c) => c.id !== action.payload);
    default:
      return state;
  }
}

export function ContactProvider({ children }) {
  const [contacts, dispatch] = useReducer(
    contactReducer,
    [],
    () => {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    }
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
  }, [contacts]);

  return (
    <ContactContext.Provider value={{ contacts, dispatch }}>
      {children}
    </ContactContext.Provider>
  );
}

export function useContactContext() {
  const ctx = useContext(ContactContext);
  if (!ctx) throw new Error('useContactContext must be used within ContactProvider');
  return ctx;
}
