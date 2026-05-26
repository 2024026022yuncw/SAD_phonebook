import { useState } from 'react';
import { useContacts } from '../../hooks/useContacts';

const GROUPS = ['', '가족', '친구', '직장', '기타'];

const EMPTY_FORM = { name: '', phone: '', email: '', address: '', group: '', memo: '' };

export default function ContactForm({ initialData, onSubmit }) {
  const [form, setForm] = useState(initialData ? { ...EMPTY_FORM, ...initialData } : EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const { contacts } = useContacts();

  function validate() {
    const errs = {};
    if (!form.name.trim()) errs.name = '이름은 필수입니다.';
    else if (form.name.length > 50) errs.name = '이름은 50자 이내여야 합니다.';
    if (!form.phone.trim()) errs.phone = '전화번호는 필수입니다.';
    else if (!/^[\d\s\-+]+$/.test(form.phone)) errs.phone = '올바른 전화번호 형식이 아닙니다.';
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = '올바른 이메일 형식이 아닙니다.';

    const duplicate = contacts.find(
      (c) => c.phone === form.phone && c.id !== initialData?.id
    );
    if (duplicate) errs.phone = `이미 등록된 전화번호입니다. (${duplicate.name})`;

    return errs;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    onSubmit(form);
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>이름 *</label>
        <input name="name" value={form.name} onChange={handleChange} maxLength={50} />
        {errors.name && <span className="error">{errors.name}</span>}
      </div>
      <div className="form-group">
        <label>전화번호 *</label>
        <input name="phone" value={form.phone} onChange={handleChange} maxLength={20} />
        {errors.phone && <span className="error">{errors.phone}</span>}
      </div>
      <div className="form-group">
        <label>이메일</label>
        <input name="email" type="email" value={form.email} onChange={handleChange} />
        {errors.email && <span className="error">{errors.email}</span>}
      </div>
      <div className="form-group">
        <label>주소</label>
        <input name="address" value={form.address} onChange={handleChange} maxLength={200} />
      </div>
      <div className="form-group">
        <label>그룹</label>
        <select name="group" value={form.group} onChange={handleChange}>
          {GROUPS.map((g) => (
            <option key={g} value={g}>{g || '선택 안 함'}</option>
          ))}
        </select>
      </div>
      <div className="form-group">
        <label>메모</label>
        <textarea name="memo" value={form.memo} onChange={handleChange} maxLength={500} rows={3} />
      </div>
      <button type="submit" className="submit-btn">저장</button>
    </form>
  );
}
