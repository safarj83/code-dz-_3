/*Доп.задание №_ 4*/
// Создаём массив из 10 случайных чисел (от 1 до 100)
const randomNumbers = [];
for (let i = 0; i < 10; i++) {
  randomNumbers.push(Math.floor(Math.random() * 100) + 1);
}

// Находим минимальное число
let minNumber = randomNumbers[0];
for (let i = 1; i < randomNumbers.length; i++) {
  if (randomNumbers[i] < minNumber) {
    minNumber = randomNumbers[i];
  }
}

console.log("Массив случайных чисел:", randomNumbers);
console.log("Минимальное число:", minNumber);




