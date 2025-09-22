//Check if a user is either admin or super-admin using OR (||).

let role = "super-admin";

if (role === "admin" || role === "super-admin") {
  console.log("Access granted.");
} else {
  console.log("Access denied.");
}

//Output => Access granted.

/*
role === "admin" checks if the user is an admin.
role === "super-admin" checks for super-admin.
|| means if either one is true, access is granted.
*/