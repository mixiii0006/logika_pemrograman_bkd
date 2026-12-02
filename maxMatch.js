const VALID_WORDS = ["aku", "kamu", "dia", "kami", "kita", "mereka", "anak", "orang", "guru", "murid", "ibu"];

function maxMatch(input) {
  const tokens = [];
  let i = 0;

  while (i < input.length) {
    let maxWord = "";

    for (let j = i; j < input.length; j++) {
      const temp = input.slice(i, j + 1);
      if (VALID_WORDS.includes(temp) && temp.length > maxWord.length) {
        maxWord = temp;
      }
    }

    if (maxWord === "") maxWord = input[i]; 
    tokens.push(maxWord);
    i += maxWord.length;
  }


  return tokens;
}

console.log(maxMatch("akukamudiakami"));
console.log(maxMatch("akukanakorangguruibu"));