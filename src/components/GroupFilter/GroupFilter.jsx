export default function GroupFilter({ groups, selected, onSelect }) {
  return (
    <div className="group-filter">
      {groups.map((g) => (
        <button
          key={g}
          className={selected === g ? 'active' : ''}
          onClick={() => onSelect(g)}
        >
          {g}
        </button>
      ))}
    </div>
  );
}
