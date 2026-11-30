import { ADD_PRODUCT, EDIT_PRODUCT, DELETE_PRODUCT } from '../actions/products.jsx';

export default function productReducer(products = [], action) {
  switch (action.type) {
    case ADD_PRODUCT:
      return [...products, action.product];
    case EDIT_PRODUCT:
      return products.map(product =>
        product.id === action.id ? { ...product, ...action.data } : product
      );
    case DELETE_PRODUCT:
      return products.filter(product => product.id !== action.id);
    default:
      return products;
  }
}
