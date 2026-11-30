export const ADD_PRODUCT = 'shopping/added';
export const EDIT_PRODUCT = 'shopping/edited';
export const DELETE_PRODUCT = 'shopping/removed';

export const addProduct = (data) => ({
  type: ADD_PRODUCT,
  product: { ...data, id: crypto.randomUUID() }
});

export const editProduct = (id, data) => ({ type: EDIT_PRODUCT, id, data });
export const deleteProduct = (id) => ({ type: DELETE_PRODUCT, id });
