const h = React.createElement;
const { useRef, useState } = React;

const emptyFields = { title: '', price: '', qty: '1' };
const currency = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB'
});

function formatPrice(cents) {
  return currency.format(cents / 100);
}

function ShoppingForm({ fields, editing, titleInput, changeField, save, cancel }) {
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

  return h('form', { onSubmit: submit },
    h('label', null, 'Название',
      h('input', {
        name: 'title', value: fields.title, onChange: change, required: true, ref: titleInput
      })),
    h('label', null, 'Цена за единицу, ₽',
      h('input', {
        name: 'price', type: 'number', min: '0.01', max: '100000000', step: '0.01',
        value: fields.price, onChange: change, required: true
      })),
    h('label', null, 'Количество',
      h('input', {
        name: 'qty', type: 'number', min: '1', max: '100000', step: '1',
        value: fields.qty, onChange: change, required: true
      })),
    h('button', { type: 'submit' }, editing ? 'Сохранить' : 'Добавить'),
    editing && h('button', { type: 'button', onClick: cancel }, 'Отмена'));
}

function ShoppingTable({ items, edit, remove }) {
  const columns = ['Покупка', 'Цена', 'Количество', 'Стоимость', 'Действия'];

  return h('div', { className: 'scroll' },
    h('table', null,
      h('thead', null, h('tr', null,
        columns.map(column => h('th', { key: column, scope: 'col' }, column))
      )),
      h('tbody', null, items.map(item =>
        h('tr', { key: item.id, onDoubleClick: () => edit(item) },
          h('td', null, item.title),
          h('td', null, formatPrice(item.cents)),
          h('td', null, item.qty),
          h('td', null, formatPrice(item.cents * item.qty)),
          h('td', null,
            h('button', { type: 'button', onClick: () => edit(item) }, 'Изменить'),
            h('button', { type: 'button', onClick: () => remove(item.id) }, 'Удалить')
          ))
      ))
    ));
}

function ShoppingApp() {
  const [items, setItems] = useState([]);
  const [fields, setFields] = useState(emptyFields);
  const [editingId, setEditingId] = useState(null);
  const nextId = useRef(1);
  const titleInput = useRef(null);

  function changeField(name, value) {
    setFields(current => ({ ...current, [name]: value }));
  }

  function reset() {
    setFields(emptyFields);
    setEditingId(null);
    titleInput.current.setCustomValidity('');
  }

  function edit(item) {
    setEditingId(item.id);
    setFields({
      title: item.title,
      price: String(item.cents / 100),
      qty: String(item.qty)
    });
    titleInput.current.setCustomValidity('');
    titleInput.current.focus();
  }

  function save(data) {
    if (editingId === null) {
      const item = { id: nextId.current++, ...data };
      setItems(current => [...current, item]);
    } else {
      setItems(current => current.map(item =>
        item.id === editingId ? { ...item, ...data } : item
      ));
    }
    reset();
  }

  function remove(id) {
    setItems(current => current.filter(item => item.id !== id));
    if (editingId === id) reset();
  }

  const total = items.reduce((sum, item) => sum + item.cents * item.qty, 0);

  return h(React.Fragment, null,
    h('a', { href: 'index.html' }, 'К заданиям'),
    h('h1', null, 'Список покупок'),
    h(ShoppingForm, {
      fields, editing: editingId !== null, titleInput, changeField, save, cancel: reset
    }),
    h(ShoppingTable, { items, edit, remove }),
    h('p', null, 'Итого: ', h('output', { 'aria-live': 'polite' }, formatPrice(total))));
}

ReactDOM.createRoot(document.querySelector('#root')).render(h(ShoppingApp));
