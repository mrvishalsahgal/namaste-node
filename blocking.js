const crypto = require("crypto");

console.log("Before");

crypto.pbkdf2("password", "salt", 100000, 64, "sha512", (err, key) => {
    console.log("Password");
});

console.log("After");