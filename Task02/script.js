let text = `Lorem ipsum dolor sit amet, consectetur adipisicing elit. Deserunt ea earum incidunt minima nihil. Blanditiis consectetur cumque debitis delectus dolor dolorem dolorum, eos laboriosam, modi nemo, quasi quos sint voluptatibus!`;

let newStr = text[12] + text[6] + text[18] + text[25];
console.log("1:", newStr);
console.log("2:", text.toLowerCase());
let pos = text.indexOf("in");
console.log("3:");
while (pos !== -1) {
    console.log(pos);
    pos = text.indexOf("in", pos + 1);
}
console.log("4:", text.split(" "));
console.log("5:", text.split("").reverse().join(""));
function ucFirst(txt) {
    let newTxt = txt[0].toUpperCase() + txt.slice(1);
    return newTxt;
}
console.log("6:", ucFirst('some text'));