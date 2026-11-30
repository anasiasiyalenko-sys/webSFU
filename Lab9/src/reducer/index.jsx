import { combineReducers } from 'redux';
import productReducer from './product.jsx';
import postsReducer from './posts.jsx';

export default combineReducers({
  products: productReducer,
  posts: postsReducer
});
