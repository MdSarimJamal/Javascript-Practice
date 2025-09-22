//Check if a user can apply for a loan: age > 21, salary > 25K, has no debts.


let age = 25;
let salary = 35000;
let debts = false;
if(age > 21 && salary > 25000 && !(debts)){
    console.log("The user can apply for loan.")
}else{
    console.log("The user cannot apply for loan")
}