# Day 2 of TypeScript

1. **Generic Functions**: Generics allow functions to be reusable across multiple types without sacrificing type safety. Using `any` disables TypeScript's guardrails, and duplicating functions for each type is redundant. Generics sit in the sweet spot reusable like `any`, but type-safe like explicit types. Example: `function getFirstElement<T>(arr: T[]): T | undefined`.

2. **Interfaces and Type Aliases**: An `interface` defines the shape of an object and acts as a contract that TypeScript enforces at compile time. A `type` alias handles everything else like union types (`string | number`), tuples (`[number, number]`), and function signatures. Rule of thumb: use `interface` for objects, `type` for everything else.

3. **Literal Types**: Variables can be constrained to specific constant values using literal types. For example, `type Status = "active" | "passive"` means the variable can only ever hold one of those exact strings. This is especially powerful when combined with union types to model real-world states like API responses.

4. **Narrowing**: When working with union types, TypeScript needs help figuring out which specific type a value is at runtime. This is done through narrowing techniques: `typeof` for primitives (`string`, `number`, `boolean`), `instanceof` for classes and objects (`Date`, `Array`), `in` operator for checking if a property exists on an object, and direct `=== null` checks for null (since `typeof null` is a known JS bug that returns `"object"`).

5. **Union Types (`T | undefined`)**: The `|` operator means "either this or that". `T | undefined` tells TypeScript a value can be of type `T` or undefined. This forces callers to handle both cases before using the value, making code more defensive and production-safe. This came up naturally when fixing the return type of `getFirstElement` since `arr[0]` on an empty array returns `undefined` at runtime.