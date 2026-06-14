function capitalize(string) {
  return string[0].toUpperCase() + string.slice(1).toLowerCase();
}

function reverseString(string) {
  return string.split("").toReversed().join("");
}

const calculator = {
  add(x, y) {
    return x + y;
  },
  subtract(x, y) {
    return x - y;
  },
  divide(x, y) {
    if (y === 0) throw new Error("Can't divide by zero");
    return x / y;
  },
  multiply(x, y) {
    return x * y;
  },
};

const caesarCipher = (() => {
  function caesarCipher({ shift, word }) {
    shift = makeShiftProper(shift);
    if (shift === 0 || shift === 26) return word;

    const charArray = word.split("");
    let newWord = "";

    charArray.forEach((char) => {
      let code = char.charCodeAt(0);
      if (code >= 65 && code <= 90) {
        code = code + shift;
        code = code > 90 ? code - 26 : code;
      } else if (code >= 97 && code <= 122) {
        code = code + shift;
        code = code > 122 ? code - 26 : code;
      }
      newWord += String.fromCharCode(code);
    });

    return newWord;
  }

  function makeShiftProper(shift) {
    if (shift >= 0 && shift <= 26) return shift;
    return makeShiftProper(shift + (shift < 0 ? 26 : -26));
  }

  return caesarCipher;
})();







function analyzeArray(array) {
    const sum = array.reduce((prev, curr) => {
        return prev + (typeof(curr) == "number" ? curr : 0)
    }, 0)
    const length = array.length;
    const average = +((sum / length).toFixed(1));
    array.sort((a, b) => a - b)
    return {
        average:average,
        length: length,
        min: array[0],
        max: array[length-1]
    }
    
}








export { capitalize, reverseString, calculator, caesarCipher, analyzeArray };
