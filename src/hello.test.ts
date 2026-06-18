import { describe, it, expect } from "bun:test"
import { greet, add } from "./hello.ts"

describe("greet", () => {
  it("returns a greeting", () => {
    expect(greet("world")).toBe("Hello, world!")
  })

  it("throws on blank name", () => {
    expect(() => greet("  ")).toThrow("name cannot be blank")
  })
})

describe("add", () => {
  it("adds two numbers", () => {
    expect(add(2, 3)).toBe(5)
  })
})
