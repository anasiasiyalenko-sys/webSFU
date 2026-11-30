function Menu() {
  return h(React.Fragment, null,
    h('h1', null, 'Лабораторная работа № 9'),
    h('nav', { 'aria-label': 'Задания' },
      h('ol', null,
        h('li', null, h('a', { href: '#shopping' }, 'Калькулятор продуктов')),
        h('li', null, h('a', { href: '#feed' }, 'Публикации — форма и список')),
        h('li', null, h('a', { href: '#posts' }, 'Публикации — список, добавление и просмотр')))));
}

function subscribeToRoute(change) {
  window.addEventListener('hashchange', change);
  return () => window.removeEventListener('hashchange', change);
}

function App() {
  const route = React.useSyncExternalStore(subscribeToRoute, () => location.hash);
  if (route === '#shopping') return h(ShoppingApp);
  if (['#feed', '#posts', '#new'].includes(route) || route.startsWith('#post/')) {
    return h(AppComponent, { route });
  }
  return h(Menu);
}

ReactDOM.createRoot(document.getElementById('root')).render(h(App));
