const form = document.querySelector('form');
const summary = document.querySelector('section');
const namePart = /^\p{L}[\p{L}\p{M}]*(?:[-'’‐‑]\p{L}[\p{L}\p{M}]*)*$/u;

function localDateString(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

function validate() {
  const {name, dob, phone} = form.elements;
  const parts = name.value.trim().split(/\s+/);
  const validName = parts.length >= 2 && parts.every(part => namePart.test(part));
  name.setCustomValidity(name.value && !validName ? 'Введите фамилию и имя без номера группы. Допускаются буквы, пробелы, дефисы и апострофы.' : '');

  const today = new Date();
  const earliest = new Date(today.getFullYear() - 130, today.getMonth(), today.getDate());
  dob.min = localDateString(earliest);
  dob.max = localDateString(today);
  dob.setCustomValidity(dob.validity.rangeUnderflow || dob.validity.rangeOverflow
    ? 'Проверьте год рождения. Укажите дату за последние 130 лет, не позднее сегодняшнего дня.'
    : '');
  phone.setCustomValidity(/^[+() 0-9-]+$/.test(phone.value) && /^\d{10,15}$/.test(phone.value.replace(/\D/g,'')) ? '' : 'Введите телефон из 10–15 цифр.');
}
validate();
form.addEventListener('reset', () => {
  for (const field of [form.elements.name, form.elements.dob, form.elements.phone]) field.setCustomValidity('');
});
form.addEventListener('input', () => {summary.hidden = true; validate()});
form.addEventListener('submit', event => {
  event.preventDefault();
  validate();
  if (!form.reportValidity()) return;
  const list = summary.querySelector('dl');
  list.replaceChildren();
  for (const [key,value] of new FormData(form)) {
    const term = document.createElement('dt');
    term.textContent = form.elements[key].labels[0].textContent;
    const detail = document.createElement('dd');
    detail.textContent = value.trim() || '—';
    list.append(term, detail);
  }
  form.reset();
  summary.hidden = false;
  summary.scrollIntoView({block:'nearest'});
});
