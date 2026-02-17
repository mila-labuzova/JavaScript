// Задание 7.1

function printInfo() {
  console.log(`Name: ${this.name}, Age: ${this.age}`);
}

const person = {
  name: 'Людмила',
  age: 33
};

printInfo.call(person);



// Задание 7.2

function calculate(a, b, operator) {
  if (operator === '+') {
    return a + b;
  } else if (operator === '-') {
    return a - b;
  } else if (operator === '*') {
    return a * b;
  } else if (operator === '/') {
    return a / b;
  }
}

const thisArg = { a: 2, b: 3, operator: "+" };
const args = [2, 3, "+"];

calculate.apply(thisArg, args);



// Задание 7.3

const users = [
  { name: "Кайло Рен", age: 15 },
  { name: "Дарт Вейдер", age: 31 },
  { name: "Лорд Гривус", age: 17 },
  { name: "Люк Скайвокер", age: 18 },
  { name: "Оби-Ван Кеноби", age: 40 },
];

const uгsersAdult = users.filter((user) => {return user.age >= 18;});
const uгsersAdultName = uгsersAdult.map((user) => user.name);

console.log(uгsersAdult);
console.log(uгsersAdultName);



// Задание 7.4

function setFullName(newName) {
  this.fullName = newName;
}

const setPersonFullName = setFullName.bind(person);

setPersonFullName("John Smith");

console.log(person);



// Задание 7.5

function uniqueSortedNumbers (numbers) {
  const uniqueArray = Array.from(new Set(numbers));
  uniqueArray.sort((a, b) => a - b);
  return uniqueArray;
}

const num = [2, 6, 1, 8, 3, 1, 1, 4, 5, 8, 5, 3, 7];
uniqueSortedNumbers(num);