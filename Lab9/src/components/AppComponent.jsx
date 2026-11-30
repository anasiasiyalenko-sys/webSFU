import { Link, useNavigate, useParams } from 'react-router-dom';
import { connect } from 'react-redux';
import { addPost, deletePost } from '../actions/posts.jsx';
import PostForm from './PostForm.jsx';
import PostList, { Post } from './PostList.jsx';

function AppComponent({ view, posts, addPost, deletePost }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const isFeed = view === 'feed';

  function save(title, text) {
    addPost(title, text);
    if (!isFeed) navigate('/posts');
  }

  function remove(id) {
    deletePost(id);
    if (view === 'detail') navigate('/posts', { replace: true });
  }

  let content;
  switch (view) {
    case 'new':
      content = <PostForm save={save} />;
      break;
    case 'detail': {
      const post = posts.find(post => post.id === id);
      content = post ? <Post post={post} remove={remove} /> : <p>Публикация не найдена.</p>;
      break;
    }
    default:
      content = (
        <>
          {isFeed && <PostForm save={save} />}
          <PostList posts={posts} linked={!isFeed} remove={remove} />
        </>
      );
  }

  return (
    <>
      <Link to="/">К заданиям</Link>
      <h1>Публикации</h1>
      {!isFeed && (
        <nav>
          <Link to="/posts">Все публикации</Link>
          <Link to="/new">Добавить публикацию</Link>
        </nav>
      )}
      {content}
    </>
  );
}

export default connect(
  state => ({ posts: state.posts }),
  { addPost, deletePost }
)(AppComponent);
