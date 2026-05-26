import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useContacts } from '../hooks/useContacts';
import SearchBar from '../components/SearchBar/SearchBar';
import GroupFilter from '../components/GroupFilter/GroupFilter';
import ContactList from '../components/ContactList/ContactList';

export default function HomePage() {
  const { contacts } = useContacts();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState('전체');

  const groups = ['전체', ...new Set(contacts.map((c) => c.group).filter(Boolean))];

  const filtered = contacts
    .filter((c) => group === '전체' || c.group === group)
    .filter(
      (c) =>
        c.name.includes(query) || c.phone.includes(query)
    )
    .sort((a, b) => a.name.localeCompare(b.name, 'ko'));

  return (
    <div className="page">
      <header className="page-header">
        <h1>전화번호부</h1>
        <button onClick={() => navigate('/add')}>+ 추가</button>
      </header>
      <SearchBar value={query} onChange={setQuery} />
      <GroupFilter groups={groups} selected={group} onSelect={setGroup} />
      <ContactList contacts={filtered} />
    </div>
  );
}
