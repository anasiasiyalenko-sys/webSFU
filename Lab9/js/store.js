function itemsReducer(items = [], action) {
  switch (action.type) {
    case 'shopping/added':
      return [...items, action.item];
    case 'shopping/edited':
      return items.map(item => item.id === action.id ? { ...item, ...action.data } : item);
    case 'shopping/removed':
      return items.filter(item => item.id !== action.id);
    default:
      return items;
  }
}

function postsReducer(posts = [], action) {
  switch (action.type) {
    case 'posts/added':
      return [action.post, ...posts];
    case 'posts/removed':
      return posts.filter(post => post.id !== action.id);
    default:
      return posts;
  }
}

const storageKey = 'webSFU-lab9-posts';
function loadPosts() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(saved)) {
      return saved.filter(post => post && ['id', 'title', 'text', 'date']
        .every(key => typeof post[key] === 'string'));
    }
  } catch { /* Хранилище браузера может быть недоступно. */ }
  return [];
}

const store = Redux.createStore(
  Redux.combineReducers({ items: itemsReducer, posts: postsReducer }),
  { posts: loadPosts() }
);

let savedPosts = store.getState().posts;
store.subscribe(() => {
  const posts = store.getState().posts;
  if (posts === savedPosts) return;
  savedPosts = posts;
  try { localStorage.setItem(storageKey, JSON.stringify(posts)); }
  catch { /* Публикации остаются доступны в текущем сеансе. */ }
});

const h = React.createElement;
function useSelector(select) {
  return React.useSyncExternalStore(store.subscribe, () => select(store.getState()));
}

function newId() {
  return Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-');
}
