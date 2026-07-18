// return sum
const sumOfArray = (arr) => {
  const numbers = arr;
  let sum = 0;
  for (const num of numbers) {
    sum += num;
  }
  return sum;
};

// const numbers = [5, 4, 6, 2, 20, 15, 13];
// const result = sumOfArray(numbers);
// console.log("Sum of numbers in an array is: ", result);

// return even numbers
const checkIfEven = (numbers) => {
  const evenArr = [];
  for (const num of numbers) {
    if (num % 2 === 0) {
      evenArr.push(num);
    }
  }
  return evenArr;
};

const numbers = [2, 5, 8, 6, 9, 13, 24, 54, 53, 71, 29];
const result = checkIfEven(numbers);
console.log("All even numbers are: ", result);
