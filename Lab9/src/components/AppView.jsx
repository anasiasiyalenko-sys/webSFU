import { Link, Route, Routes } from 'react-router-dom';
import ShoppingApp from './ShoppingApp.jsx';
import AppComponent from './AppComponent.jsx';

function TaskList() {
  return (
    <>
      <h1>Лабораторная работа № 9</h1>
      <nav aria-label="Задания">
        <ol>
          <li><Link to="/shopping">Калькулятор продуктов</Link></li>
          <li><Link to="/feed">Публикации — форма и список</Link></li>
          <li><Link to="/posts">Публикации — список, добавление и просмотр</Link></li>
        </ol>
      </nav>
    </>
  );
}

export default function AppView() {
  return (
    <Routes>
      <Route path="/shopping" element={<ShoppingApp />} />
      <Route path="/feed" element={<AppComponent view="feed" />} />
      <Route path="/posts" element={<AppComponent view="list" />} />
      <Route path="/new" element={<AppComponent view="new" />} />
      <Route path="/post/:id" element={<AppComponent view="detail" />} />
      <Route path="*" element={<TaskList />} />
    </Routes>
  );
}
