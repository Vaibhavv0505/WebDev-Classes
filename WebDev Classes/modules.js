const fs = require("fs");
let text = fs.readFileSync("teext.txt", "utf-8");
text = text.replace("vaibhav", "wertyui");
console.log(text);

fs.writeFileSync("vaibhav.txt", text);
