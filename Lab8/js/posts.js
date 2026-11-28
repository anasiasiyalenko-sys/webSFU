const h = React.createElement;
const {useState,useEffect} = React;
function PostForm({save}) {
  const [title,setTitle]=useState('');
  const [text,setText]=useState('');
  return h('form',{onSubmit:e=>{
    e.preventDefault(); if(title.trim() && text.trim()) save(title.trim(),text.trim());
  }},h('label',null,'Название',h('input',{required:true,value:title,onChange:e=>setTitle(e.target.value)})),
    h('label',null,'Текст',h('textarea',{required:true,value:text,onChange:e=>setText(e.target.value)})),
    h('button',{type:'submit'},'Опубликовать'));
}
function PostList({posts,remove}) {
  if(!posts.length) return h('p',null,'Публикаций пока нет.');
  return posts.map(p=>h('article',{key:p.id},h('h2',null,h('a',{href:'#post/'+p.id},p.title)),
    h('p',null,p.text),h('time',{dateTime:p.date},new Date(p.date).toLocaleDateString('ru-RU')),
    h('button',{onClick:()=>remove(p.id)},'Удалить')));
}
function AppComponent(){
  const [posts,setPosts]=useState(()=>{try{return JSON.parse(localStorage.getItem('webSFU-posts'))||[]}catch{return []}});
  const [route,setRoute]=useState(location.hash);
  useEffect(()=>{const change=()=>setRoute(location.hash);window.addEventListener('hashchange',change);return ()=>window.removeEventListener('hashchange',change)},[]);
  useEffect(()=>{try{localStorage.setItem('webSFU-posts',JSON.stringify(posts))}catch{}},[posts]);
  function save(title,text){setPosts([{id:crypto.randomUUID(),title,text,date:new Date().toISOString()},...posts]);location.hash='list'}
  function remove(id){setPosts(posts.filter(p=>p.id!==id));location.hash='list'}
  let view;
  if(route==='#new') view=h(PostForm,{save});
  else if(route.startsWith('#post/')){
    const post=posts.find(p=>p.id===route.slice(6));
    view=post?h('article',null,h('h2',null,post.title),h('p',null,post.text),h('time',{dateTime:post.date},new Date(post.date).toLocaleString('ru-RU')),h('button',{onClick:()=>remove(post.id)},'Удалить')):h('p',null,'Публикация не найдена.');
  } else view=h(PostList,{posts,remove});
  return h(React.Fragment,null,h('a',{href:'index.html'},'К заданиям'),h('h1',null,'Публикации'),h('nav',null,h('a',{href:'#list'},'Все публикации'),h('a',{href:'#new'},'Добавить')),view);
}
ReactDOM.createRoot(document.getElementById('root')).render(h(AppComponent));
