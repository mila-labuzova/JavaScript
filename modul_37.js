// Задание 6.1

const word = prompt("Введите слово: ");
const letters = word.toLowerCase().split('');
let reversLetters = [];
for (let i = word.length - 1; i >= 0; i-=1) {
  reversLetters.push(word[i]);
}

const reversWord = reversLetters.join('');
if (word === reversWord) {
  console.log(`Слово ${word} является палиндромом`);
} else {
  console.log(`Слово ${word} не является палиндромом`);
}


// Задание 6.2

const arr = [1, 2, 3, 1, 5, 4, 2, 3, 5, 'they', 'don\'t', 'know', 'that', 'we', 'know', 'that', 'they', 'know' ]; 
const newArr = Array.from(new Set(arr));
console.log(newArr);



// Задание 6.3

const number = +prompt('Введите число: ');
arrNumber = [];
for (let i = 0; i <= number; i +=1) {
  arrNumber.push(i);
}
console.log(arrNumber);



// Задание 6.4

let field = '';
for (let i = 1; i <= 9; i +=1) {
  if (i % 2 === 0) {
    field += 'o' + ' ';
  } else {
    field += 'x' + ' ';
  }
  if (i % 3 === 0) {
    field +='\n';
  }
}
console.log(field);



// Задание 6.5

const obj = {
  some: 'some',
  dom: 'text',
  arr: [1, 2, 3, 4, 5],
  tom: 'there'
};

values = Object.values(obj);
arrValues = [];
for (let value of values) {
  if (!Array.isArray(value)) {
    arrValues.push(value);
  } else {
    for (let elem of value) {
      arrValues.push(elem);
    }
  }
}
console.log(arrValues);