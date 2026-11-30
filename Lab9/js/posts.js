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

function AppComponent({ route }) {
  const posts = useSelector(state => state.posts);
  const routed = route !== '#feed';

  function save(title, text) {
    const post = { id: newId(), title, text, date: new Date().toISOString() };
    store.dispatch({ type: 'posts/added', post });
    if (routed) location.hash = 'posts';
  }

  function remove(id) {
    store.dispatch({ type: 'posts/removed', id });
    if (routed) location.hash = 'posts';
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
    h('a', { href: '#' }, 'К заданиям'),
    h('h1', null, 'Публикации'),
    routed && h('nav', null, h('a', { href: '#posts' }, 'Все публикации'),
      h('a', { href: '#new' }, 'Добавить публикацию')), view);
}
