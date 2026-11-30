const currency = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB' });

export default function List({ products, edit, remove }) {
  const total = products.reduce((sum, product) => sum + product.cents * product.qty, 0);

  return (
    <>
      <div className="scroll">
        <table>
          <thead>
            <tr>
              <th scope="col">Покупка</th>
              <th scope="col">Цена</th>
              <th scope="col">Количество</th>
              <th scope="col">Стоимость</th>
              <th scope="col">Действия</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product.id} onDoubleClick={() => edit(product)}>
                <td>{product.title}</td>
                <td>{currency.format(product.cents / 100)}</td>
                <td>{product.qty}</td>
                <td>{currency.format(product.cents * product.qty / 100)}</td>
                <td>
                  <button type="button" onClick={() => edit(product)}>Изменить</button>
                  <button type="button" onClick={() => remove(product.id)}>Удалить</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>Итого: <output aria-live="polite">{currency.format(total / 100)}</output></p>
    </>
  );
}
