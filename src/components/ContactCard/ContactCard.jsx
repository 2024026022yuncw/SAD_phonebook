import { useNavigate } from 'react-router-dom';

export default function ContactCard({ contact }) {
  const navigate = useNavigate();

  return (
    <li className="contact-card" onClick={() => navigate(`/detail/${contact.id}`)}>
      <div className="contact-card-info">
        <span className="contact-name">{contact.name}</span>
        <span className="contact-phone">{contact.phone}</span>
        {contact.group && <span className="contact-group">{contact.group}</span>}
      </div>
      <button
        className="edit-btn"
        onClick={(e) => {
          e.stopPropagation();
          navigate(`/edit/${contact.id}`);
        }}
      >
        편집
      </button>
    </li>
  );
}
