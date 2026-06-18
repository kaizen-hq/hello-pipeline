export function greet(name: string): string {
  if (!name.trim()) throw new Error("name cannot be blank")
  return `Hello, ${name}!`
}

export function add(a: number, b: number): number {
  return a + b
}
