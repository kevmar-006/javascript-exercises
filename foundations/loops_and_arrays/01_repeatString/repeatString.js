const repeatString = function(str, num) {
if (num < 0) {
    return "ERROR";
}

let result = ""
for (let i = 0; i <= num; i++) {
    let result = result += str;
}
};

// Do not edit below this line
module.exports = repeatString;
