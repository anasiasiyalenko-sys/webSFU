export const ADD_POST = 'posts/added';
export const DELETE_POST = 'posts/removed';

export const addPost = (title, text) => ({
  type: ADD_POST,
  post: { id: crypto.randomUUID(), title, text, date: new Date().toISOString() }
});

export const deletePost = (id) => ({ type: DELETE_POST, id });
