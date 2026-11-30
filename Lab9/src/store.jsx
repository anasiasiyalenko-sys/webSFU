import { createStore } from 'redux';
import reducer from './reducer/index.jsx';

const storageKey = 'webSFU-lab9-posts';

function loadPosts() {
  try {
    const posts = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(posts)) {
      return posts.filter(post => post && ['id', 'title', 'text', 'date']
        .every(key => typeof post[key] === 'string'));
    }
  } catch {
    // Хранилище браузера может быть недоступно.
  }
  return [];
}

export const store = createStore(reducer, { posts: loadPosts() });

let savedPosts = store.getState().posts;
store.subscribe(() => {
  const posts = store.getState().posts;
  if (posts === savedPosts) return;
  savedPosts = posts;
  try {
    localStorage.setItem(storageKey, JSON.stringify(posts));
  } catch {
    // Публикации остаются доступны в текущем сеансе.
  }
});
