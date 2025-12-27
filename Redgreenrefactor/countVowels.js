// Green : Sharing the implementation
/*function countVowels(str) {
  let arr = str.split('');
  let a = arr.filter(letter => letter === "a");
  let e = arr.filter(letter => letter === "e");
  let i = arr.filter(letter => letter === "i");
  let o = arr.filter(letter => letter === "o");
  let u = arr.filter(letter => letter === "u");

  return a.length + e.length + i.length + o.length + u.length;
}

console.log(countVowels("applesauce"));*/

//Refactor : 
function countVowels(str) {
  const vowels = ["a", "e", "i", "o", "u"];
  let count = 0;

  for (const letter of str.toLowerCase()) {
    if (vowels.includes(letter)) {
      count++;
    }
  }

  return count;
}

module.exports = { countVowels } ;