//What is the difference between == and === in JS?

/*== (Loose Equality)
 Compares values after converting types if needed.*/

"5" == 5  // true (string "5" is converted to number 5)

/*=== (Strict Equality)
 Compares both value and type — no type conversion.*/

 "5" === 5  // false (string ≠ number)


 /*
- Use == if you want JavaScript to be flexible with types.
- Use === if you want exact match (recommended for cleaner, safer code).
*/