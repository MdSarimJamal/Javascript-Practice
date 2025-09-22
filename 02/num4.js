//What's the difference between var, let, and const?

/*
var=>
- Function-scoped
- Can be re-declared and updated
- Gets hoisted (moved to the top of its scope), but without its value  


let=>
- Block-scoped (limited to { })
- Can be updated but not re-declared in the same scope
- Also hoisted, but not initialized (using it before declaration causes an error)


const=>
- Block-scoped
- Cannot be updated or re-declared
- Must be initialized at the time of declaration
*/
