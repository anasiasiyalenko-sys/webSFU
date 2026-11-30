export default function PostForm({ save }) {
  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const { title, text } = form.elements;
    for (const field of [title, text]) {
      if (!field.value.trim()) {
        field.setCustomValidity('Введите текст.');
        field.reportValidity();
        return;
      }
    }
    save(title.value.trim(), text.value.trim());
    form.reset();
  }

  function clearError(event) {
    event.currentTarget.setCustomValidity('');
  }

  return (
    <form onSubmit={submit}>
      <label>Название<input name="title" onInput={clearError} required /></label>
      <label>Текст<textarea name="text" rows={4} onInput={clearError} required /></label>
      <button type="submit">Опубликовать</button>
    </form>
  );
}
