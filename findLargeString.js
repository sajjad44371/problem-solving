const voice = "I am learning programming to become a programmer.";
const words = voice.split(" ");

let longestWord = "";

for (let i = 0; i < words.length; i++) {
  if (words[i].length > longestWord.length) {
    longestWord = words[i];
  }
}

console.log(longestWord)