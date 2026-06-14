import { capitalize } from ".";


describe("capitalize should return a capitalize string", () => {
    test("return capitalize string", () => {
        expect(capitalize("hello")).toBe("Hello")
    })
    test("works with uppercase strings", () => {
        expect(capitalize("ME")).toBe("Me")
        expect(capitalize("bYe")).toBe("Bye")
    })
})

