//Write a program where all logical operators are used in one condition.

let isLoggedIn = true;
let isAdmin = false;
let has2FAEnabled = true;

if ((isLoggedIn && has2FAEnabled) || (!isAdmin && isLoggedIn)) {
  console.log("Access granted");
} else {
  console.log("Access denied.");
}

/*
isLoggedIn && has2FAEnabled → checks if the user is logged in and has two-factor authentication
!isAdmin && isLoggedIn → checks if the user is not an admin but still logged in
|| → allows access if either of the above is true
*/