const form = document.querySelector('form');
const items = [];
let editing = null;
const rub = new Intl.NumberFormat('ru-RU',{style:'currency',currency:'RUB'});
function reset() {
  editing = null; form.reset(); form.querySelector('[type=submit]').textContent = 'Добавить';
  document.querySelector('#cancel').hidden = true;
}
function edit(item) {
  editing = item; form.elements.title.value = item.title; form.elements.qty.value = item.qty;
  form.elements.price.value = item.cents / 100;
  form.querySelector('[type=submit]').textContent = 'Сохранить'; document.querySelector('#cancel').hidden = false;
  form.elements.title.focus();
}
function render() {
  const body = document.querySelector('tbody');
  body.replaceChildren();
  let total = 0;
  items.forEach(item=>{
    const row = body.insertRow();
    const cost = item.qty * item.cents;
    total += cost;
    for (const value of [item.title,rub.format(item.cents/100),item.qty,rub.format(cost/100)]) row.insertCell().textContent = value;
    row.ondblclick = ()=>edit(item);
    const actions = row.insertCell();
    for (const label of ['Изменить','Удалить']) {
      const button = document.createElement('button'); button.textContent=label;
      button.onclick=()=>{if(label==='Изменить') edit(item); else {items.splice(items.indexOf(item),1); if(editing===item) reset(); render()}};
      actions.append(button);
    }
  });
  document.querySelector('output').textContent=rub.format(total/100);
}
form.onsubmit=event=>{
  event.preventDefault();
  const title=form.elements.title.value.trim();
  if(!title){form.elements.title.setCustomValidity('Введите название');form.reportValidity();return}
  const data={title,qty:form.elements.qty.valueAsNumber,cents:Math.round(form.elements.price.valueAsNumber*100)};
  if(editing) Object.assign(editing,data); else items.push(data);
  reset(); render();
};
form.elements.title.oninput=()=>form.elements.title.setCustomValidity('');
document.querySelector('#cancel').onclick=reset;
render();
