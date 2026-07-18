const removeDuplicate = (array) => {
  const newArray = [];
  for (const item of array) {
    if (newArray.includes(item) === false) {
      newArray.push(item);
    }
  }
  return newArray;
};

const members = ["nahid", "jahid", "rahid", "sahid", "rahid", "nahid"];
const numbers = [5, 12, 54, 12, 65, 45, 54, 5, 12, 5];

const result1 = removeDuplicate(members);
const result2 = removeDuplicate(numbers);

console.log(result1);
console.log(result2);
