import { useParams, useNavigate } from 'react-router-dom';
import { useContacts } from '../hooks/useContacts';
import ContactDetail from '../components/ContactDetail/ContactDetail';

export default function DetailPage() {
  const { id } = useParams();
  const { getContact, deleteContact } = useContacts();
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

  function handleDelete() {
    if (window.confirm(`"${contact.name}" 연락처를 삭제하시겠습니까?\n삭제된 연락처는 복구할 수 없습니다.`)) {
      deleteContact(id);
      navigate('/');
    }
  }

  return (
    <div className="page">
      <header className="page-header">
        <button onClick={() => navigate(-1)}>← 뒤로</button>
        <h1>연락처 상세</h1>
        <button onClick={() => navigate(`/edit/${id}`)}>편집</button>
      </header>
      <ContactDetail contact={contact} onDelete={handleDelete} />
    </div>
  );
}
