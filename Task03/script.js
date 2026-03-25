const paragraphs = document.querySelectorAll("#paragraphs p");
const lengths = Array.from(paragraphs).map(p => p.innerText.length);
console.log("3.1. Довжина абзаців:", lengths);


let arr = [20, 17, 4, -4, 10, -9, 13, 4, 12, 22, 13, 19, 1, 3];
let minVal = Math.min(...arr);
let maxVal = Math.max(...arr);
console.log("Мінімальне:", minVal, "Максимальне:", maxVal);
let evenCount = arr.filter(n => n % 2 === 0).length;
let oddCount = arr.filter(n => n % 2 !== 0).length;
console.log("Парні:", evenCount, "Непарні:", oddCount);
let twoDigitCount = arr.filter(n => Math.abs(n) >= 10 && Math.abs(n) <= 99).length;
console.log("Чисел з двома цифрами:", twoDigitCount);
let positiveCount = arr.filter(n => n > 0).length;
let negativeCount = arr.filter(n => n < 0).length;
console.log("Додатні:", positiveCount, "Від’ємні:", negativeCount);
let sortedArr = [...arr].sort((a,b) => a - b);
console.log("Відсортований масив:", sortedArr);
let reversedArr = [...arr].reverse();
console.log("Масив у зворотному порядку:", reversedArr);