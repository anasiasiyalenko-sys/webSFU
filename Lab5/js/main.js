function validDate(day, month, year) {
  const leap = year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0);
  const days = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return Number.isInteger(year) && year > 0 && Number.isInteger(month) && month >= 1 && month <= 12 && Number.isInteger(day) && day >= 1 && day <= days[month-1];
}
function sumBetweenE(values) {
  let first = -1, last = -1;
  for (let i=0; i<values.length; i++) {
    if (Math.abs(values[i] - Math.E) <= 1e-5) {
      if (first < 0) first = i;
      last = i;
    }
  }
  if (first === last) return null;
  let sum = 0;
  for (let i=first+1; i<last; i++) sum += values[i];
  return sum;
}
function prime(n) {
  if (n < 2) return false;
  for (let i=2; i*i<=n; i++) if (n%i===0) return false;
  return true;
}
// Считаем по введённым цифрам до округления числа в JavaScript.
function digitSum(value) {
  const [mantissa, exponent = '0'] = String(value).toLowerCase().replace(/^[+-]/, '').split('e');
  const [whole, fraction = ''] = mantissa.split('.');
  const digits = whole + fraction;
  const end = Math.min(digits.length, whole.length + Number(exponent));
  let sum = 0;
  for (let i = 0; i < end; i++) sum += Number(digits[i]);
  return sum;
}
function longest(text) {
  const words = text.match(/\p{L}+(?:[-’']\p{L}+)*/gu) || [];
  return words.reduce((best, word) => word.length > best.length ? word : best, '');
}
function connect(id, calculate) {
  document.getElementById(id).onsubmit = event => {
    event.preventDefault();
    const form = event.currentTarget;
    form.querySelector('output').textContent = calculate(new FormData(form));
  };
}
connect('calendar', data => validDate(...['day','month','year'].map(k=>Number(data.get(k)))) ? 'Дата корректна.' : 'Такой даты нет.');
connect('numbers', data => {
  const raw = data.get('values').trim();
  const tokens = raw.replaceAll(',', '.').split(/\s+/);
  const decimal = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;
  if (!tokens.every(s => decimal.test(s) && Number.isFinite(Number(s)))) return 'Введите конечные числа через пробел.';
  const values = tokens.map(Number);
  const sum = sumBetweenE(values);
  const kept = tokens.filter(token => !prime(digitSum(token)));
  return 'А. Сумма между первым и последним e: '+(sum ?? 'нужны два совпадения')+'\nБ. После удаления элементов с простой суммой цифр: '+(kept.join('; ') || 'пустой массив');
});
connect('words', data => longest(data.get('sentence')) || 'Слов не найдено.');
