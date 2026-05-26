import { useNavigate } from 'react-router-dom';
import { useContacts } from '../hooks/useContacts';
import ContactForm from '../components/ContactForm/ContactForm';

export default function AddPage() {
  const { addContact } = useContacts();
  const navigate = useNavigate();

  function handleSubmit(data) {
    addContact(data);
    navigate('/');
  }

  return (
    <div className="page">
      <header className="page-header">
        <button onClick={() => navigate(-1)}>← 뒤로</button>
        <h1>연락처 추가</h1>
      </header>
      <ContactForm onSubmit={handleSubmit} />
    </div>
  );
}
