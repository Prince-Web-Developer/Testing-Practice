import {
  capitalize,
  reverseString,
  calculator,
  caesarCipher,
  analyzeArray,
} from ".";

describe("capitalize", () => {
  test("works", () => {
    expect(capitalize("hello")).toBe("Hello");
  });
  test("works with uppercase strings", () => {
    expect(capitalize("ME")).toBe("Me");
    expect(capitalize("bYe")).toBe("Bye");
  });
});

describe("reverseString", () => {
  test("works", () => {
    expect(reverseString("hello")).toBe("olleh");
    expect(reverseString("hi")).toBe("ih");
  });
  test("works with numbers", () => {
    expect(reverseString("he3llo")).toBe("oll3eh");
  });
  test("works with single character", () => {
    expect(reverseString("i")).toBe("i");
  });
});

describe("calculator", () => {
  describe("add function", () => {
    test("exists", () => {
      expect(calculator.add).not.toBeUndefined();
    });
    test("works", () => {
      expect(calculator.add(2, 3)).toBe(5);
    });
    test("works with negative numbers", () => {
      expect(calculator.add(-2, -3)).toBe(-5);
      expect(calculator.add(-2, 3)).toBe(1);
    });
  });

  describe("subtract function", () => {
    test("exists", () => {
      expect(calculator.subtract).not.toBeUndefined();
    });
    test("works", () => {
      expect(calculator.subtract(2, 3)).toBe(-1);
    });
    test("works with negative numbers", () => {
      expect(calculator.subtract(-2, -3)).toBe(1);
      expect(calculator.subtract(-2, 3)).toBe(-5);
    });
  });

  describe("divide function", () => {
    test("exists", () => {
      expect(calculator.divide).not.toBeUndefined();
    });
    test("works", () => {
      expect(calculator.divide(2, 2)).toBe(1);
      expect(calculator.divide(2, -1)).toBe(-2);
    });
    test("throws error when zero is divisor", () => {
      expect(() => calculator.divide(2, 0)).toThrow(/^Can't divide by zero$/);
    });
    test("works with floating point numbers", () => {
      expect(calculator.divide(3, 1.5)).toBe(2);
      expect(calculator.divide(5, 2)).toBeCloseTo(2.5);
    });
  });

  describe("multiply function", () => {
    test("exists", () => {
      expect(calculator.multiply).not.toBeUndefined();
    });
    test("works", () => {
      expect(calculator.multiply(2, 2)).toBe(4);
      expect(calculator.multiply(2, -1)).toBe(-2);
    });
    test("returns zero. when zero is given as argument", () => {
      expect(calculator.multiply(2, 0)).toBe(0);
      expect(calculator.multiply(0, 10)).toBe(0);
    });
    test("works with floating point numbers", () => {
      expect(calculator.multiply(3, 1.5)).toBeCloseTo(4.5);
      expect(calculator.multiply(5, 7.2)).toBe(36);
    });
  });
});

describe("caesarCipher", () => {
  test("works in normal cases", () => {
    expect(caesarCipher({ shift: 4, word: "hello" })).toBe("lipps");
    expect(caesarCipher({ shift: 1, word: "hi" })).toBe("ij");
  });
  test("works when alphabet exceed z", () => {
    expect(caesarCipher({ shift: 3, word: "xyz" })).toBe("abc");
    expect(caesarCipher({ shift: 10, word: "js" })).toBe("tc");
  });
  test("maintain case", () => {
    expect(caesarCipher({ shift: 9, word: "PhD" })).toBe("YqM");
  });
  test("ignore punctuation, spaces, and other non-alphabetical characters", () => {
    expect(caesarCipher({ shift: 1, word: "hello, world!" })).toBe(
      "ifmmp, xpsme!",
    );
    expect(caesarCipher({ shift: 1, word: "here's comes the $$$" })).toBe(
      "ifsf't dpnft uif $$$",
    );
  });
  test("works with negative shift", () => {
    expect(caesarCipher({ shift: -1, word: "Hello World" })).toBe(
      "Gdkkn Vnqkc",
    );
  });
  test("shifts zero character when shift is zero", () => {
    expect(caesarCipher({ shift: 0, word: "Hello World" })).toBe("Hello World");
  });
  test("works with shift more than 26", () => {
    expect(caesarCipher({ shift: 52, word: "end" })).toBe("end");
  });
});

describe("analyzeArray", () => {
  const anyNumber = expect.any(Number);
  test("returns a object with desire fields", () => {
    expect(analyzeArray([1, 2])).toMatchObject({
      average: anyNumber,
      min: anyNumber,
      max: anyNumber,
      length: anyNumber,
    });
  });
  test("gives correct output in normal cases", () => {
    expect(analyzeArray([1, 5, 3, 9])).toStrictEqual({
      average: 4.5,
      min: 1,
      max: 9,
      length: 4,
    });
  });
  test("round off to one decimal point", () => {
    expect(analyzeArray([2, 7, 1])).toStrictEqual({
      average: 3.3,
      min: 1,
      max: 7,
      length: 3,
    });
  });
  test("takes floating numbers", () => {
    expect(analyzeArray([2.5, 1.5])).toStrictEqual({
      average: 2,
      min: 1.5,
      max: 2.5,
      length: 2,
    });
  });
});
