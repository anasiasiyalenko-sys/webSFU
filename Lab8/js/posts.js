const h = React.createElement;
const { useState, useEffect } = React;
const storageKey = 'webSFU-posts';

function loadPosts() {
  try {
    const posts = JSON.parse(localStorage.getItem(storageKey));
    return Array.isArray(posts) ? posts.filter(post =>
      post && ['id', 'title', 'text', 'date'].every(key => typeof post[key] === 'string')
    ) : [];
  } catch {
    return [];
  }
}

function PostForm({ save }) {
  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    for (const field of [form.elements.title, form.elements.text]) {
      if (!field.value.trim()) {
        field.setCustomValidity('Введите текст.');
        field.reportValidity();
        return;
      }
    }
    save(form.elements.title.value.trim(), form.elements.text.value.trim());
    form.reset();
  }
  const fieldProps = { required: true, onInput: e => e.target.setCustomValidity('') };
  return h('form', { onSubmit: submit },
    h('label', null, 'Название', h('input', { ...fieldProps, name: 'title' })),
    h('label', null, 'Текст', h('textarea', { ...fieldProps, name: 'text', rows: 4 })),
    h('button', { type: 'submit' }, 'Опубликовать'));
}

function Post({ post, linked, remove }) {
  return h('article', null,
    h('h2', null, linked ? h('a', { href: '#post/' + post.id }, post.title) : post.title),
    h('p', null, post.text),
    h('time', { dateTime: post.date }, new Date(post.date).toLocaleString('ru-RU')),
    h('button', { onClick: () => remove(post.id) }, 'Удалить'));
}

function PostList({ posts, linked, remove }) {
  if (!posts.length) return h('p', null, 'Публикаций пока нет.');
  return posts.map(post => h(Post, { key: post.id, post, linked, remove }));
}

function AppComponent() {
  const routed = document.body.dataset.mode === 'pages';
  const [posts, setPosts] = useState(loadPosts);
  const [route, setRoute] = useState(location.hash);
  useEffect(() => {
    const change = () => setRoute(location.hash);
    window.addEventListener('hashchange', change);
    return () => window.removeEventListener('hashchange', change);
  }, []);
  useEffect(() => {
    try { localStorage.setItem(storageKey, JSON.stringify(posts)); }
    catch { /* The current session still holds the list. */ }
  }, [posts]);

  function save(title, text) {
    const post = { id: crypto.randomUUID(), title, text, date: new Date().toISOString() };
    setPosts(current => [post, ...current]);
    if (routed) location.hash = 'list';
  }
  function remove(id) {
    setPosts(current => current.filter(post => post.id !== id));
    if (routed) location.hash = 'list';
  }

  const list = h(PostList, { posts, linked: routed, remove });
  let view = list;
  if (!routed) {
    view = h(React.Fragment, null, h(PostForm, { save }), list);
  } else if (route === '#new') {
    view = h(PostForm, { save });
  } else if (route.startsWith('#post/')) {
    const post = posts.find(item => item.id === route.slice(6));
    view = post ? h(Post, { post, remove }) : h('p', null, 'Публикация не найдена.');
  }
  return h(React.Fragment, null,
    h('a', { href: 'index.html' }, 'К заданиям'),
    h('h1', null, 'Публикации'),
    routed && h('nav', null, h('a', { href: '#list' }, 'Все публикации'),
      h('a', { href: '#new' }, 'Добавить публикацию')), view);
}

ReactDOM.createRoot(document.querySelector('#root')).render(h(AppComponent));

