export default function FormAdd({ fields, editing, titleInput, changeField, save, cancel }) {
  function change(event) {
    const input = event.currentTarget;
    input.setCustomValidity('');
    changeField(input.name, input.value);
  }

  function submit(event) {
    event.preventDefault();
    const title = fields.title.trim();
    if (!title) {
      titleInput.current.setCustomValidity('Введите название.');
      titleInput.current.reportValidity();
      return;
    }

    save({
      title,
      cents: Math.round(Number(fields.price) * 100),
      qty: Number(fields.qty)
    });
  }

  return (
    <form onSubmit={submit}>
      <label>
        Название
        <input name="title" value={fields.title} onChange={change} ref={titleInput} required />
      </label>
      <label>
        Цена за единицу, ₽
        <input name="price" type="number" min="0.01" max="100000000" step="0.01"
          value={fields.price} onChange={change} required />
      </label>
      <label>
        Количество
        <input name="qty" type="number" min="1" max="100000" step="1"
          value={fields.qty} onChange={change} required />
      </label>
      <button type="submit">{editing ? 'Сохранить' : 'Добавить'}</button>
      {editing && <button type="button" onClick={cancel}>Отмена</button>}
    </form>
  );
}
