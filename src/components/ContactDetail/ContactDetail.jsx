export default function ContactDetail({ contact, onDelete }) {
  const fields = [
    { label: '이름', value: contact.name },
    { label: '전화번호', value: contact.phone },
    { label: '이메일', value: contact.email },
    { label: '주소', value: contact.address },
    { label: '그룹', value: contact.group },
    { label: '메모', value: contact.memo },
  ];

  return (
    <div className="contact-detail">
      <dl>
        {fields.map(
          ({ label, value }) =>
            value && (
              <div key={label} className="detail-row">
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            )
        )}
      </dl>
      <button className="delete-btn" onClick={onDelete}>
        연락처 삭제
      </button>
    </div>
  );
}
