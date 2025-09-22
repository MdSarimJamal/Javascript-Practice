/*10. Write a program that outputs the output of:

js
console.log("2" + 2);
console.log("2" - 2);*/

console.log("2" + 2); // Outout=> "22"
console.log("2" - 2); // Output=> 0

/*

"2" + 2` → The `+` operator with a string causes **string concatenation**, so it becomes `"22"` (string).
"2" - 2` → The `-` operator forces **numeric conversion**, so `"2"` becomes `2`, and `2 - 2` gives `0` (number).

+ = string-friendly → does concatenation if a string is involved.
-, *, / = number-only → does numeric conversion.
*/
