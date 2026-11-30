import { ADD_POST, DELETE_POST } from '../actions/posts.jsx';

export default function postsReducer(posts = [], action) {
  switch (action.type) {
    case ADD_POST:
      return [action.post, ...posts];
    case DELETE_POST:
      return posts.filter(post => post.id !== action.id);
    default:
      return posts;
  }
}
