import ContactCard from '../ContactCard/ContactCard';

export default function ContactList({ contacts }) {
  if (contacts.length === 0) {
    return <p className="empty-message">검색 결과 없음</p>;
  }

  return (
    <ul className="contact-list">
      {contacts.map((contact) => (
        <ContactCard key={contact.id} contact={contact} />
      ))}
    </ul>
  );
}
