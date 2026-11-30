import { Link } from 'react-router-dom';

export function Post({ post, linked, remove }) {
  return (
    <article>
      <h2>{linked ? <Link to={'/post/' + post.id}>{post.title}</Link> : post.title}</h2>
      <p>{post.text}</p>
      <time dateTime={post.date}>{new Date(post.date).toLocaleString('ru-RU')}</time>
      <button type="button" onClick={() => remove(post.id)}>Удалить</button>
    </article>
  );
}

export default function PostList({ posts, linked, remove }) {
  if (!posts.length) return <p>Публикаций пока нет.</p>;
  return posts.map(post => <Post key={post.id} post={post} linked={linked} remove={remove} />);
}
