/*FUNCTIONS
-- A block of code that performs a particular task*/

function sayHello() {
    console.log('Hey Sarim')
}

sayHello() //calling of function
sayHello()
sayHello()
sayHello()
sayHello()
sayHello()
sayHello()


//Parameters

function add(a, b){
    console.log(a+ b)
}
add(5, 10)

function multiply(a, b){
    console.log(a* b)
}
multiply(5, 4)


function addnumbers(){
    let ans = 0
    for (let i = 0; i< arguments.length; i = i+1){
        ans = ans + arguments[i]
    }
    return ans
}
let result = addnumbers(2,3,5)
console.log(result)