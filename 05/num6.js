//Combine 3 conditions using logical AND.

let isAuthenticated = true;
let isEmailVerified = true;
let isMaleGender = true;

if (isAuthenticated && isEmailVerified && isMaleGender) {
  console.log("Login successful. Welcome!");
} else {
  console.log("Login failed. Please check your credentials or verify your email.");
}