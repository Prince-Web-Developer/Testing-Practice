import { capitalize, reverseString } from ".";


describe("capitalize should return a capitalize string", () => {
    test("capitalize works", () => {
        expect(capitalize("hello")).toBe("Hello")
    })
    test("works with uppercase strings", () => {
        expect(capitalize("ME")).toBe("Me")
        expect(capitalize("bYe")).toBe("Bye")
    })
})

describe("reverseString reverse a string", () => {
    test("reverseString works", () => {
        expect(reverseString("hello")).toBe("olleh")
        expect(reverseString("hi")).toBe("ih")
    })
    test("works with numbers", () => {
        expect(reverseString("he3llo")).toBe("oll3eh")
    })
    test("return one word as it is", () => {
        expect(reverseString("i")).toBe("i")
    })
})
