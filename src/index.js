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

export { capitalize, reverseString, calculator };
