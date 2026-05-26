import { useParams, useNavigate } from 'react-router-dom';
import { useContacts } from '../hooks/useContacts';
import ContactForm from '../components/ContactForm/ContactForm';

export default function EditPage() {
  const { id } = useParams();
  const { getContact, updateContact } = useContacts();
  const navigate = useNavigate();
  const contact = getContact(id);

  if (!contact) {
    return (
      <div className="page">
        <p>연락처를 찾을 수 없습니다.</p>
        <button onClick={() => navigate('/')}>홈으로</button>
      </div>
    );
  }

  function handleSubmit(data) {
    updateContact({ ...contact, ...data });
    navigate(`/detail/${id}`);
  }

  return (
    <div className="page">
      <header className="page-header">
        <button onClick={() => navigate(-1)}>← 뒤로</button>
        <h1>연락처 수정</h1>
      </header>
      <ContactForm initialData={contact} onSubmit={handleSubmit} />
    </div>
  );
}
