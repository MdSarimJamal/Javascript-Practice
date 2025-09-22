//Validate a login: user is authenticated and email is verified.

let isAuthenticated = true;
let isEmailVerified = true;

if (isAuthenticated && isEmailVerified) {
  console.log("Login successful. Welcome!");
} else {
  console.log("Login failed. Please check your credentials or verify your email.");
}

/*
&& ensures both conditions must be true.
If either isAuthenticated or isEmailVerified is false, login fails.
*/