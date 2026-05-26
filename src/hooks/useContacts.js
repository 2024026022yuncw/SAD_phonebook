import { useContactContext } from '../context/ContactContext';

export function useContacts() {
  const { contacts, dispatch } = useContactContext();

  function addContact(data) {
    dispatch({
      type: 'ADD',
      payload: { ...data, id: crypto.randomUUID(), createdAt: new Date().toISOString() },
    });
  }

  function updateContact(data) {
    dispatch({ type: 'UPDATE', payload: { ...data, updatedAt: new Date().toISOString() } });
  }

  function deleteContact(id) {
    dispatch({ type: 'DELETE', payload: id });
  }

  function getContact(id) {
    return contacts.find((c) => c.id === id);
  }

  return { contacts, addContact, updateContact, deleteContact, getContact };
}
