const heights = [65, 60, 63, 61, 62, 78, 74, 70, 72, 67, 73];

const getMax = (numbers) => {
  let maxNum = numbers[0];
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > maxNum) {
      maxNum = numbers[i];
    }
  }
  return maxNum;
};

const max = getMax(heights);
console.log("Max number is:", max);
