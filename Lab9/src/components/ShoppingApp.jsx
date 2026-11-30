import { useRef, useState } from 'react';
import { connect } from 'react-redux';
import { Link } from 'react-router-dom';
import { addProduct, editProduct, deleteProduct } from '../actions/products.jsx';
import FormAdd from './FormAdd.jsx';
import List from './List.jsx';

const emptyFields = { title: '', price: '', qty: '1' };

function ShoppingApp({ products, addProduct, editProduct, deleteProduct }) {
  const [fields, setFields] = useState(emptyFields);
  const [editingId, setEditingId] = useState(null);
  const titleInput = useRef(null);

  function changeField(name, value) {
    setFields(current => ({ ...current, [name]: value }));
  }

  function reset() {
    setFields(emptyFields);
    setEditingId(null);
    titleInput.current.setCustomValidity('');
  }

  function edit(product) {
    setEditingId(product.id);
    setFields({ title: product.title, price: String(product.cents / 100), qty: String(product.qty) });
    titleInput.current.setCustomValidity('');
    titleInput.current.focus();
  }

  function save(data) {
    if (editingId === null) {
      addProduct(data);
    } else {
      editProduct(editingId, data);
    }
    reset();
  }

  function remove(id) {
    deleteProduct(id);
    if (editingId === id) reset();
  }

  return (
    <>
      <Link to="/">К заданиям</Link>
      <h1>Список покупок</h1>
      <FormAdd fields={fields} editing={editingId !== null} titleInput={titleInput}
        changeField={changeField} save={save} cancel={reset} />
      <List products={products} edit={edit} remove={remove} />
    </>
  );
}

export default connect(
  state => ({ products: state.products }),
  { addProduct, editProduct, deleteProduct }
)(ShoppingApp);
