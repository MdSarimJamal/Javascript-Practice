//Use NOT (!) to check if a variable is not undefined.

let username = "guest"; // Try changing this to undefined

if (!(username === undefined)) {
  console.log("username is defined.");
} else {
  console.log("username is undefined.");
}

/* NOT(!) gate kaafi confusing tha, in short yaad rakhne k liye bass itna samjho
ke tum jo bhi bolo ge wo uska ulta output dega.. undefined username tha to
output me user is defined aaya,agar hum not operator hataa denge, to username is 
undefined batayega
*/
